-- EKOS Coatings shop: schema Supabase. Eseguire una volta nel SQL Editor.
create extension if not exists pgcrypto;

create table settings (key text primary key, value text);
insert into settings values
 ('vat_rate','22'),('shipping_flat','9.99'),('free_shipping_over',''),
 ('iban','IT36X0306983331000000537611'),('bank_holder','Ekos srl'),
 ('shop_email','info@ekoscoatings.it') on conflict do nothing;

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null,
  parent_id uuid references categories(id), position int default 0);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, code text, name text not null,
  category_id uuid references categories(id),
  short_desc text, long_desc text,
  features jsonb default '[]', uses jsonb default '[]', application jsonb default '[]',
  images jsonb default '[]', tds_url text, sds_url text,
  featured boolean default false, is_new boolean default false, bestseller boolean default false,
  special_shipping numeric(8,2),            -- costo trasporto particolare (opzionale)
  seo_title text, seo_desc text,
  active boolean default true, created_at timestamptz default now());

create table variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  label text not null,                      -- es. "5 kg"
  sku text, price_net numeric(10,2),        -- IVA esclusa; vuoto = non acquistabile
  compare_at numeric(10,2),                 -- prezzo barrato per promozioni
  stock int default 0, position int default 0, active boolean default true);

create table discount_codes (
  code text primary key, percent numeric(5,2), amount numeric(10,2),
  active boolean default true, expires_at timestamptz);

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  is_admin boolean default false, full_name text, phone text, company text,
  vat_number text, sdi text, address jsonb);

create table orders (
  id uuid primary key default gen_random_uuid(),
  number serial, user_id uuid references auth.users,
  email text not null, status text default 'in_attesa',
  payment_method text, payment_ref text,
  items jsonb not null, ship_address jsonb, bill_address jsonb,
  subtotal numeric(10,2), discount numeric(10,2) default 0,
  shipping numeric(10,2), vat numeric(10,2), total numeric(10,2),
  discount_code text, note text, created_at timestamptz default now());

create or replace function is_admin() returns boolean language sql security definer stable set search_path = public as
$$ select coalesce((select is_admin from profiles where id=auth.uid()),false) $$;

create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as
$$ begin insert into public.profiles(id) values(new.id) on conflict do nothing; return new; end $$;
create trigger on_auth_user_created after insert on auth.users
 for each row execute procedure handle_new_user();

alter table settings enable row level security;       alter table categories enable row level security;
alter table products enable row level security;       alter table variants enable row level security;
alter table discount_codes enable row level security; alter table profiles enable row level security;
alter table orders enable row level security;

create policy "pub read settings" on settings for select using (key in ('vat_rate','shipping_flat','free_shipping_over'));
create policy "admin settings" on settings for all using (is_admin()) with check (is_admin());
create policy "pub read cat" on categories for select using (true);
create policy "admin cat" on categories for all using (is_admin()) with check (is_admin());
create policy "pub read prod" on products for select using (active or is_admin());
create policy "admin prod" on products for all using (is_admin()) with check (is_admin());
create policy "pub read var" on variants for select using (active or is_admin());
create policy "admin var" on variants for all using (is_admin()) with check (is_admin());
create policy "admin codes" on discount_codes for all using (is_admin()) with check (is_admin());
create policy "own profile" on profiles for select using (id=auth.uid() or is_admin());
create policy "own profile upd" on profiles for update using (id=auth.uid()) with check (id=auth.uid() and is_admin=(select is_admin from profiles where id=auth.uid()));
create policy "admin profiles" on profiles for all using (is_admin()) with check (is_admin());
create policy "own orders" on orders for select using (user_id=auth.uid() or is_admin());
create policy "admin orders" on orders for update using (is_admin());
-- Gli ordini si creano SOLO dalla funzione create-order (service role): nessuna insert pubblica.

-- Archivio file: bucket pubblico per foto e PDF
insert into storage.buckets (id,name,public) values ('shop','shop',true) on conflict do nothing;
create policy "pub read files" on storage.objects for select using (bucket_id='shop');
create policy "admin files" on storage.objects for all using (bucket_id='shop' and is_admin()) with check (bucket_id='shop' and is_admin());

-- Quando un ordine passa a "pagato" (Stripe o bonifico confermato dall'admin) scala le giacenze.
create or replace function on_order_paid() returns trigger language plpgsql security definer set search_path = public as
$$ declare i jsonb; begin
  if new.status='pagato' and old.status is distinct from 'pagato' then
    for i in select * from jsonb_array_elements(new.items) loop
      update variants set stock=greatest(stock-(i->>'qty')::int,0) where id=(i->>'variant_id')::uuid;
    end loop;
  end if; return new; end $$;
create trigger orders_paid after update on orders for each row execute procedure on_order_paid();

-- Permessi di tabella (le regole RLS sopra decidono poi chi vede/modifica cosa)
grant usage on schema public to anon, authenticated;
grant select on categories, products, variants, settings to anon, authenticated;
grant insert, update, delete on categories, products, variants, settings, discount_codes to authenticated;
grant select on discount_codes to authenticated;
grant select, insert, update, delete on profiles to authenticated;
grant select, update on orders to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
