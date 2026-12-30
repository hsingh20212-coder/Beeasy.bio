-- ============================================================
-- Beeasy.bio — Phase 2: Creator Store Pro (Verified Orders)
-- Run once in Supabase → SQL Editor → Run
-- Keeps digital download URLs strictly LOCKED until paid!
-- ============================================================

create table if not exists public.store_orders (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  product_id text not null,
  product_title text not null,
  product_type text not null default 'digital',
  amount_display text default '',
  buyer_name text not null,
  buyer_email text not null,
  payment_ref text default '',
  order_code text not null unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded')),
  delivery_url text default '',
  delivery_note text default '',
  verified_at timestamptz,
  verified_by text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_store_orders_creator on public.store_orders(creator_id, created_at desc);
create index if not exists idx_store_orders_code on public.store_orders(order_code);

alter table public.store_orders enable row level security;

-- Only the creator can read, confirm (paid), or refund their own orders
drop policy if exists "creator_manage_own_orders" on public.store_orders;
create policy "creator_manage_own_orders"
  on public.store_orders
  for all
  using (auth.uid() = creator_id)
  with check (auth.uid() = creator_id);

-- Public buyer submits a PENDING order request (NEVER auto-paid!)
create or replace function public.create_store_order(
  p_creator_id uuid,
  p_product_id text,
  p_product_title text,
  p_product_type text,
  p_amount_display text,
  p_buyer_name text,
  p_buyer_email text,
  p_payment_ref text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text;
  v_order_id uuid;
begin
  if length(trim(coalesce(p_buyer_name, ''))) < 2 or length(trim(coalesce(p_buyer_email, ''))) < 5 then
    return jsonb_build_object('ok', false, 'error', 'Name and valid email are required');
  end if;

  v_code := 'BEE-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));

  insert into public.store_orders (
    creator_id, product_id, product_title, product_type,
    amount_display, buyer_name, buyer_email, payment_ref,
    order_code, status
  ) values (
    p_creator_id,
    left(trim(p_product_id), 80),
    left(trim(p_product_title), 140),
    left(trim(coalesce(p_product_type, 'digital')), 30),
    left(trim(coalesce(p_amount_display, '')), 40),
    left(trim(p_buyer_name), 80),
    lower(left(trim(p_buyer_email), 120)),
    left(trim(coalesce(p_payment_ref, '')), 100),
    v_code,
    'pending'
  ) returning id into v_order_id;

  return jsonb_build_object('ok', true, 'order_id', v_order_id, 'order_code', v_code, 'status', 'pending');
end;
$$;

grant execute on function public.create_store_order(uuid, text, text, text, text, text, text, text) to anon, authenticated;

-- Buyer checks order status & ONLY receives delivery_url if status = 'paid'
create or replace function public.unlock_store_order(
  p_creator_id uuid,
  p_order_code text,
  p_buyer_email text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.store_orders%rowtype;
begin
  select * into v_row
  from public.store_orders
  where creator_id = p_creator_id
    and upper(order_code) = upper(trim(p_order_code))
    and lower(buyer_email) = lower(trim(p_buyer_email))
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Order not found. Check your Order Code and email.');
  end if;

  if v_row.status = 'paid' then
    return jsonb_build_object(
      'ok', true,
      'status', 'paid',
      'product_title', v_row.product_title,
      'order_code', v_row.order_code,
      'delivery_url', coalesce(v_row.delivery_url, ''),
      'delivery_note', coalesce(v_row.delivery_note, ''),
      'verified_at', v_row.verified_at
    );
  end if;

  -- Strictly locked when pending or refunded!
  return jsonb_build_object(
    'ok', true,
    'status', v_row.status,
    'product_title', v_row.product_title,
    'order_code', v_row.order_code,
    'delivery_url', '',
    'delivery_note', ''
  );
end;
$$;

grant execute on function public.unlock_store_order(uuid, text, text) to anon, authenticated;
