// Crea l'ordine calcolando prezzi, sconti, spedizione e IVA SUL SERVER (mai fidarsi del browser).
// Variabili segrete (supabase secrets set): STRIPE_SECRET_KEY, SITE_URL, RESEND_API_KEY (opz.), FROM_EMAIL (opz.)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { sendMail } from "./mail.ts";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Content-Type": "application/json" };
const r2 = (n: number) => Math.round(n * 100) / 100;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const b = await req.json();
    const items: { variant_id: string; qty: number }[] = b.items || [];
    if (!items.length) throw new Error("Carrello vuoto");
    if (!/^\S+@\S+\.\S+$/.test(b.email || "")) throw new Error("Email non valida");
    if (!b.ship_address?.line1 || !b.ship_address?.city || !b.ship_address?.zip) throw new Error("Indirizzo di spedizione incompleto");
    if (!["card", "bank"].includes(b.payment_method)) throw new Error("Metodo di pagamento non valido");

    let user_id: string | null = null;
    const tok = (req.headers.get("authorization") || "").replace("Bearer ", "");
    if (tok) { const { data } = await sb.auth.getUser(tok); user_id = data.user?.id ?? null; }

    const { data: st } = await sb.from("settings").select("*");
    const S = Object.fromEntries((st || []).map((x: any) => [x.key, x.value]));
    const vatRate = parseFloat(S.vat_rate || "22") / 100;

    const { data: vars } = await sb.from("variants")
      .select("id,label,sku,price_net,stock,active,products(id,name,active,special_shipping)")
      .in("id", items.map((i) => i.variant_id));
    let subtotal = 0, special = 0; const lines: any[] = [];
    for (const it of items) {
      const v: any = (vars || []).find((x: any) => x.id === it.variant_id);
      const q = Math.floor(it.qty);
      if (!v || !v.active || !v.products?.active || v.price_net == null) throw new Error("Prodotto non disponibile");
      if (q < 1 || q > v.stock) throw new Error(`Disponibilità insufficiente: ${v.products.name} ${v.label}`);
      subtotal += v.price_net * q;
      if (v.products.special_shipping) special = Math.max(special, Number(v.products.special_shipping));
      lines.push({ variant_id: v.id, sku: v.sku, name: v.products.name, label: v.label, qty: q, price_net: Number(v.price_net) });
    }
    subtotal = r2(subtotal);

    let discount = 0, code: string | null = null;
    if (b.discount_code) {
      const { data: d } = await sb.from("discount_codes").select("*").eq("code", String(b.discount_code).trim().toUpperCase()).eq("active", true).maybeSingle();
      if (!d || (d.expires_at && new Date(d.expires_at) < new Date())) throw new Error("Codice sconto non valido");
      discount = r2(d.percent ? subtotal * Number(d.percent) / 100 : Math.min(Number(d.amount || 0), subtotal)); code = d.code;
    }
    const free = S.free_shipping_over ? (subtotal - discount) >= parseFloat(S.free_shipping_over) : false;
    const shipping = free ? 0 : r2(Math.max(parseFloat(S.shipping_flat || "0"), special));
    const base = r2(subtotal - discount + shipping);
    // prezzi IVA inclusa: il totale è la somma dei prezzi; l'IVA è la quota contenuta
    const total = base, vat = r2(total - total / (1 + vatRate));

    const { data: o, error } = await sb.from("orders").insert({
      user_id, email: b.email, payment_method: b.payment_method, items: lines,
      ship_address: b.ship_address, bill_address: b.bill_address || b.ship_address, note: b.note || null,
      subtotal, discount, shipping, vat, total, discount_code: code,
      status: b.payment_method === "bank" ? "in_attesa_bonifico" : "in_attesa_pagamento",
    }).select().single();
    if (error) throw error;

    if (b.payment_method === "bank") {
      await sendMail(S, o, true);
      return new Response(JSON.stringify({ order: o.number, bank: { iban: S.iban, holder: S.bank_holder, causale: `Ordine ${o.number}`, total } }), { headers: cors });
    }
    const site = Deno.env.get("SHOP_URL") || "https://shop.ekoscoatings.it";
    const p = new URLSearchParams({
      mode: "payment", "allowed_payment_method_types[0]": "card", "allowed_payment_method_types[1]": "revolut_pay", "allowed_payment_method_types[2]": "klarna", "allowed_payment_method_types[3]": "satispay", customer_email: b.email, client_reference_id: o.id,
      success_url: `${site}/#/grazie/${o.number}`, cancel_url: `${site}/#/carrello`,
      "line_items[0][quantity]": "1", "line_items[0][price_data][currency]": "eur",
      "line_items[0][price_data][unit_amount]": String(Math.round(total * 100)),
      "line_items[0][price_data][product_data][name]": `Ordine EKOS Coatings n. ${o.number} (IVA inclusa)`,
      "metadata[order_id]": o.id,
    });
    const sr = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("STRIPE_SECRET_KEY")}`, "Content-Type": "application/x-www-form-urlencoded" }, body: p });
    const ss = await sr.json(); if (!sr.ok) throw new Error(ss.error?.message || "Errore Stripe");
    await sb.from("orders").update({ payment_ref: ss.id }).eq("id", o.id);
    return new Response(JSON.stringify({ order: o.number, url: ss.url }), { headers: cors });
  } catch (e) {
    return new Response(JSON.stringify({ error: String((e as Error).message || e) }), { status: 400, headers: cors });
  }
});
