export async function sendMail(S: any, o: any, bank: boolean) {
  const key = (Deno.env.get("RESEND_API_KEY") || "").trim();
  if (!key) { console.error("sendMail: RESEND_API_KEY mancante"); return; }
  const righe = o.items.map((i: any) => `${i.qty} × ${i.name} ${i.label}`).join("\n");
  const txt = `Grazie per il tuo ordine n. ${o.number} su EKOS Coatings.\n\n${righe}\n\nSpedizione: € ${o.shipping}\ndi cui IVA: € ${o.vat}\nTotale: € ${o.total}\n` +
    (bank ? `\nBonifico a ${S.bank_holder}\nIBAN ${S.iban}\nCausale: Ordine ${o.number}\nL'ordine sarà evaso dopo l'accredito.\n` : `\nPagamento ricevuto.\n`) + `\nEKOS Coatings · ${S.shop_email}`;
  const from = (Deno.env.get("FROM_EMAIL") || "EKOS Coatings <noreply@ekoscoatings.it>").trim();
  const send = async (to: string) => {
    if (!to) return;
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: S.shop_email || "info@ekoscoatings.it", subject: `Ordine n. ${o.number} – EKOS Coatings`, text: txt }),
      });
      if (!r.ok) console.error("sendMail errore Resend", r.status, await r.text());
      else console.log("sendMail ok ordine", o.number);
    } catch (e) { console.error("sendMail eccezione", String(e)); }
  };
  await send(o.email);
  if (S.shop_email && S.shop_email !== o.email) await send(S.shop_email);
}
