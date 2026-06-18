-- Migration: add a multi-image gallery column.
-- Run ONCE in Supabase dashboard → SQL Editor (your table already exists).
-- Safe to re-run.

alter table public.products
  add column if not exists images text[] not null default '{}';

-- Carry any existing single image_url into the new gallery so nothing is lost.
update public.products
  set images = array[image_url]
  where image_url is not null
    and (images is null or array_length(images, 1) is null);
