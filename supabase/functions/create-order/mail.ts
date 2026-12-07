// Email dell'ordine (cliente + negozio) con logo, via Resend.
const LOGO = "https://ekoscoatings.it/img/logo.png";
const h = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const eur = (n: unknown) => Number(n ?? 0).toLocaleString("it-IT", { style: "currency", currency: "EUR" });

function html(S: any, o: any, bank: boolean) {
  const addr = o.ship_address || {};
  const righe = o.items.map((i: any) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #e6e8e3;font-size:14px;color:#111311">${h(i.qty)} × ${h(i.name)}<br><span style="color:#6a6f67;font-size:12px">${h(i.label)}</span></td><td align="right" style="padding:10px 0;border-bottom:1px solid #e6e8e3;font-size:14px;color:#111311;white-space:nowrap">${eur(Number(i.price_net) * Number(i.qty))}</td></tr>`).join("");
  const box = bank
    ? `<div style="background:#f6f7f4;border-radius:8px;padding:16px 18px;margin:22px 0;font-size:14px;line-height:1.7;color:#111311"><b>Dati per il bonifico</b><br>Intestatario: ${h(S.bank_holder)}<br>IBAN: <b>${h(S.iban)}</b><br>Causale: <b>Ordine ${h(o.number)}</b><br>Importo: <b>${eur(o.total)}</b><br><span style="color:#6a6f67;font-size:12px">L'ordine sarà evaso dopo l'accredito.</span></div>`
    : `<div style="background:#f1faed;border-radius:8px;padding:14px 18px;margin:22px 0;font-size:14px;color:#111311"><b>Pagamento ricevuto.</b> Stiamo preparando il tuo ordine.</div>`;
  const dest = addr.line1 ? `<p style="font-size:13px;color:#6a6f67;line-height:1.6;margin:18px 0 0">Spedizione a:<br>${h(addr.line1)}, ${h(addr.zip)} ${h(addr.city)}</p>` : "";
  return `<!doctype html><html lang="it"><body style="margin:0;padding:0;background:#f2f4f0;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f4f0;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="padding:26px 32px 18px;border-bottom:3px solid #46d11c"><img src="${LOGO}" alt="EKOS Coatings" width="150" style="display:block;border:0;height:auto"></td></tr>
<tr><td style="padding:28px 32px 30px">
<h1 style="margin:0 0 6px;font-size:22px;color:#111311">Grazie per il tuo ordine</h1>
<p style="margin:0 0 20px;font-size:14px;color:#6a6f67">Ordine n. <b style="color:#111311">${h(o.number)}</b></p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${righe}
<tr><td style="padding:10px 0 2px;font-size:14px;color:#6a6f67">Spedizione</td><td align="right" style="padding:10px 0 2px;font-size:14px;color:#111311">${Number(o.shipping) ? eur(o.shipping) : "Gratuita"}</td></tr>
<tr><td style="padding:2px 0;font-size:12px;color:#6a6f67">di cui IVA</td><td align="right" style="padding:2px 0;font-size:12px;color:#6a6f67">${eur(o.vat)}</td></tr>
<tr><td style="padding:12px 0 0;font-size:17px;font-weight:bold;color:#111311">Totale (IVA incl.)</td><td align="right" style="padding:12px 0 0;font-size:17px;font-weight:bold;color:#111311">${eur(o.total)}</td></tr></table>
${box}${dest}
<p style="margin:24px 0 0;font-size:13px;color:#6a6f67;line-height:1.6">Hai domande? Rispondi a questa email o scrivici a <a href="mailto:info@ekoscoatings.it" style="color:#111311">info@ekoscoatings.it</a>, oppure chiama il +39 379 220 8055.</p>
</td></tr>
<tr><td style="background:#111311;padding:18px 32px;font-size:12px;line-height:1.6;color:#b9beb4">Ekos S.r.l. · SS 115 Gela-Vittoria km 266 · 93012 Gela (CL) · P.IVA 01357720851</td></tr>
</table></td></tr></table></body></html>`;
}

export async function sendMail(S: any, o: any, bank: boolean) {
  const key = (Deno.env.get("RESEND_API_KEY") || "").trim();
  if (!key) { console.error("sendMail: RESEND_API_KEY mancante"); return; }
  const righe = o.items.map((i: any) => `${i.qty} × ${i.name} ${i.label}`).join("\n");
  const txt = `Grazie per il tuo ordine n. ${o.number} su EKOS Coatings.\n\n${righe}\n\nSpedizione: € ${o.shipping}\ndi cui IVA: € ${o.vat}\nTotale: € ${o.total}\n` +
    (bank ? `\nBonifico a ${S.bank_holder}\nIBAN ${S.iban}\nCausale: Ordine ${o.number}\nL'ordine sarà evaso dopo l'accredito.\n` : `\nPagamento ricevuto.\n`) + `\nEKOS Coatings · ${S.shop_email}`;
  const from = (Deno.env.get("FROM_EMAIL") || "EKOS Coatings <noreply@ekoscoatings.it>").trim();
  const body = html(S, o, bank);
  const send = async (to: string) => {
    if (!to) return;
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: S.shop_email || "info@ekoscoatings.it", subject: `Ordine n. ${o.number} – EKOS Coatings`, text: txt, html: body }),
      });
      if (!r.ok) console.error("sendMail errore Resend", r.status, await r.text());
      else console.log("sendMail ok ordine", o.number);
    } catch (e) { console.error("sendMail eccezione", String(e)); }
  };
  await send(o.email);
  if (S.shop_email && S.shop_email !== o.email) await send(S.shop_email);
}
