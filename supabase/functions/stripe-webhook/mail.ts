export async function sendMail(S: any, o: any, bank: boolean) {
  const key = Deno.env.get("RESEND_API_KEY"); if (!key) return;
  const righe = o.items.map((i: any) => `${i.qty} × ${i.name} ${i.label}`).join("\n");
  const txt = `Grazie per il tuo ordine n. ${o.number} su EKOS Coatings.\n\n${righe}\n\nSpedizione: € ${o.shipping}\ndi cui IVA: € ${o.vat}\nTotale: € ${o.total}\n` +
    (bank ? `\nBonifico a ${S.bank_holder}\nIBAN ${S.iban}\nCausale: Ordine ${o.number}\nL'ordine sarà evaso dopo l'accredito.\n` : `\nPagamento ricevuto.\n`) + `\nEKOS Coatings · ${S.shop_email}`;
  const send = (to: string) => fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: Deno.env.get("FROM_EMAIL") || "EKOS Coatings <noreply@ekoscoatings.it>", to, reply_to: S.shop_email || "info@ekoscoatings.it", subject: `Ordine n. ${o.number} – EKOS Coatings`, text: txt }) });
  await send(o.email); await send(S.shop_email);
}
