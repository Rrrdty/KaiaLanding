create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content for select to anon, authenticated using (true);

drop policy if exists "Authenticated can insert site content" on public.site_content;
create policy "Authenticated can insert site content" on public.site_content for insert to authenticated with check (true);

drop policy if exists "Authenticated can update site content" on public.site_content;
create policy "Authenticated can update site content" on public.site_content for update to authenticated using (true) with check (true);

insert into public.site_content (id, content) values ('kaia-homepage', '{
"company":{"name":"PT. KAIA RAHAYU TEXINDO","brand":"KAIA B2B","tagline":"One Stop Solution for Satisfaction","location":"Taman Yasmin, Jl. Bambu Raya No. 3, Kota Bogor 16112, Jawa Barat","website":"https://kaia-b2b.com"},
"hero":{"eyebrow":"End-to-End Textile & Garment Business Partner","title":"One Stop Solution for Textile, Garment, and Material Sourcing","subtitle":"KAIA hadir sebagai solusi B2B untuk kebutuhan textile dan garment di pasar Indonesia melalui jaringan trusted mills dan vendors yang berkomitmen pada kualitas, ketepatan pesanan, dan pengiriman tepat waktu.","primaryCta":"Request Quotation","secondaryCta":"Explore Products"},
"visionMission":[{"title":"Company Vision","description":"Facilitating smooth transactions between apparel buyers and manufacturers by finding suitable mills, negotiating prices, managing product development, sourcing materials, assuring quality control, maintaining strong client relationships, staying updated with industry regulations, and providing new products to meet market demands."},{"title":"Company Mission","description":"Committed to provide products and services of great quality and value through convenience, accuracy of orders, and timely delivery."}],
"stats":[{"label":"Textile Categories","value":"12+"},{"label":"Main Services","value":"4"},{"label":"Business Model","value":"B2B"},{"label":"Market Focus","value":"Indonesia"}],
"services":[{"title":"Sourcing Material","description":"Membantu buyer menemukan material tekstil yang sesuai melalui jaringan mills dan vendors yang terpercaya.","icon":"thread"},{"title":"Quality Control","description":"Memastikan kualitas material, warna, spesifikasi, dan konsistensi produk sebelum masuk ke proses produksi atau pengiriman.","icon":"check"},{"title":"Compliance","description":"Membantu kebutuhan kepatuhan, standar produk, serta kesesuaian dengan regulasi dan kebutuhan industri tekstil.","icon":"shield"},{"title":"Product Development","description":"Mendukung pengembangan produk baru agar sesuai dengan kebutuhan market, trend, dan fungsi aplikasi produk.","icon":"pattern"}],
"products":[{"name":"Woven Fabric","category":"Application","image":"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop","desc":"Cocok untuk cargo pants, puffer jackets, raincoat, windbreaker, outdoor, active wear, dan functional apparel."},{"name":"Knitted Fabric","category":"Application","image":"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop","desc":"Digunakan untuk underwear, golfwear, shapewear, activewear, swimwear, dan cycling clothes."}],
"productTags":["Woven","Knitted","Garment Accessories","Synthetic","Sustainable","Natural","MMCF","Apparel","Home Furnishing","Technical / Functional","Greige","Stock & Fresh Order"],
"applications":["Cargo Pants","Puffer Jackets","Raincoat","Windbreaker","Outdoor","Active Wear","Underwear","Golfwear","Shapewear","Swimwear","Cycling Clothes","Functional Apparel"]
}'::jsonb) on conflict (id) do nothing;
