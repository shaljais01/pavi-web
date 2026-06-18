-- PAVI · orders schema
-- Run this once in Supabase dashboard → SQL Editor (after schema.sql).
-- Stores every order so you can see & fulfil them. Private to you:
-- RLS is on with NO policies, so the public anon key cannot read or write
-- orders at all. The website writes orders only from the server using the
-- service-role key (which bypasses RLS). You read orders in this dashboard.

create table if not exists public.orders (
  id                  text primary key,            -- e.g. PAVI-AB1CD2
  created_at          timestamptz not null default now(),
  status              text not null,               -- 'created' | 'paid'
  payment_method      text not null,               -- 'online'
  razorpay_order_id   text,
  razorpay_payment_id text,
  customer_name       text,
  email               text,
  phone               text,
  address             jsonb,                        -- {line1,line2,city,state,pincode,...}
  items               jsonb,                        -- [{id,name,price,qty}]
  subtotal            integer not null,             -- whole rupees
  shipping            integer not null,
  total               integer not null,
  currency            text not null default 'INR'
);

-- Newest orders first when you browse the table.
create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- Lock it down: RLS on, no policies = anon key has zero access.
alter table public.orders enable row level security;
