-- PAVI · seed the 6 launch products
-- Run AFTER schema.sql, in Supabase dashboard → SQL Editor.
-- Re-running updates existing rows (upsert) instead of erroring.

insert into public.products
  (id, name, price, rating, reviews, badge, badge_style, icon, tier, category, blurb, description, details, sort_order)
values
  ('aria-hoops', 'Aria Hoops', 599, 4.9, 128, 'Bestseller', 'gold', 'hoop', 'Starter', 'Earrings',
   'Everyday gold hoops that go from desk to dinner.',
   'Our most-loved hoops — lightweight enough to forget you''re wearing them, polished enough to dress up any look. The pair you''ll reach for every single day.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','Diameter ≈ 20mm · secure click clasp'], 1),

  ('noor-pendant', 'Noor Pendant', 899, 4.8, 96, null, null, 'pendant', 'Everyday', 'Necklaces',
   'A delicate pendant that layers with everything.',
   'A fine chain and a quiet little pendant that catches the light. Wear it solo for minimalist days or layer it into your stack.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','Chain ≈ 16" + 2" extender'], 2),

  ('mira-ring', 'Mira Ring', 449, 4.9, 74, 'New', 'rose', 'ring', 'Starter', 'Rings',
   'A slim stackable band with a tiny sparkle.',
   'A whisper-thin band with a single glimmer — perfect alone or stacked three-high. The easiest way to start your PAVI collection.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','Available in sizes 6–9'], 3),

  ('elara-chain', 'Elara Chain', 1499, 5.0, 52, null, null, 'chain', 'Statement', 'Necklaces',
   'A bold link chain that anchors any outfit.',
   'Our statement chain — substantial, smooth, and endlessly wearable. The piece that makes a plain white tee look intentional.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','Length ≈ 18" · lobster clasp'], 4),

  ('lina-studs', 'Lina Studs', 349, 4.9, 61, null, null, 'stud', 'Starter', 'Earrings',
   'Tiny everyday studs you never take off.',
   'The set-and-forget studs — small, sweet, and made to be worn through showers, workouts, and everything in between.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','≈ 5mm · butterfly backs'], 5),

  ('tara-bracelet', 'Tara Bracelet', 1199, 4.8, 38, null, null, 'bracelet', 'Statement', 'Bracelets',
   'A dainty chain bracelet with an adjustable fit.',
   'A fine, fluid chain that sits perfectly on the wrist. Adjustable so it''s just-right whether you''re typing or toasting.',
   array['18k gold plated stainless steel','Waterproof & anti-tarnish','Hypoallergenic · nickel-free','Adjustable 6"–8"'], 6)
on conflict (id) do update set
  name        = excluded.name,
  price       = excluded.price,
  rating      = excluded.rating,
  reviews     = excluded.reviews,
  badge       = excluded.badge,
  badge_style = excluded.badge_style,
  icon        = excluded.icon,
  tier        = excluded.tier,
  category    = excluded.category,
  blurb       = excluded.blurb,
  description = excluded.description,
  details     = excluded.details,
  sort_order  = excluded.sort_order;
