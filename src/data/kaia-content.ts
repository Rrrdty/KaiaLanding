import type { KaiaContent } from "@/types/content";
export const KAIA_CONTENT_ID = "kaia-homepage";
export const defaultKaiaContent: KaiaContent = {
  company: {
    name: "PT. KAIA RAHAYU TEXINDO",
    brand: "KAIA B2B",
    logo: "",
    tagline: "One Stop Solution for Satisfaction",
    location:
      "Taman Yasmin, Jl. Bambu Raya No. 3, Kota Bogor 16112, Jawa Barat",
    website: "https://kaia-b2b.com",
    whatsapp: "6281316577323",
  },
  hero: {
    eyebrow: "End-to-End Textile & Garment Business Partner",
    title: "One Stop Solution for Textile, Garment, and Material Sourcing",
    subtitle:
      "KAIA hadir sebagai solusi B2B untuk kebutuhan textile dan garment di pasar Indonesia melalui jaringan trusted mills dan vendors yang berkomitmen pada kualitas, ketepatan pesanan, dan pengiriman tepat waktu.",
    primaryCta: "Request Quotation",
    secondaryCta: "Explore Products",
  },
  visionMission: [
    {
      title: "Company Vision",
      description:
        "Facilitating smooth transactions between apparel buyers and manufacturers by finding suitable mills, negotiating prices, managing product development, sourcing materials, assuring quality control, maintaining strong client relationships, staying updated with industry regulations, and providing new products to meet market demands.",
    },
    {
      title: "Company Mission",
      description:
        "Committed to provide products and services of great quality and value through convenience, accuracy of orders, and timely delivery.",
    },
  ],
  stats: [
    { label: "Textile Categories", value: "12+" },
    { label: "Main Services", value: "4" },
    { label: "Business Model", value: "B2B" },
    { label: "Market Focus", value: "Indonesia" },
  ],
  services: [
    {
      title: "Sourcing Material",
      description:
        "Membantu buyer menemukan material tekstil yang sesuai melalui jaringan mills dan vendors yang terpercaya.",
      icon: "thread",
    },
    {
      title: "Quality Control",
      description:
        "Memastikan kualitas material, warna, spesifikasi, dan konsistensi produk sebelum masuk ke proses produksi atau pengiriman.",
      icon: "check",
    },
    {
      title: "Compliance",
      description:
        "Membantu kebutuhan kepatuhan, standar produk, serta kesesuaian dengan regulasi dan kebutuhan industri tekstil.",
      icon: "shield",
    },
    {
      title: "Product Development",
      description:
        "Mendukung pengembangan produk baru agar sesuai dengan kebutuhan market, trend, dan fungsi aplikasi produk.",
      icon: "pattern",
    },
  ],
  products: [
    {
      name: "Woven Fabric",
      category: "Application",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
      desc: "Cocok untuk cargo pants, puffer jackets, raincoat, windbreaker, outdoor, active wear, dan functional apparel.",
    },
    {
      name: "Knitted Fabric",
      category: "Application",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
      desc: "Digunakan untuk underwear, golfwear, shapewear, activewear, swimwear, dan cycling clothes.",
    },
  ],
  productTags: [
    "Woven",
    "Knitted",
    "Garment Accessories",
    "Synthetic",
    "Sustainable",
    "Natural",
    "MMCF",
    "Apparel",
    "Home Furnishing",
    "Technical / Functional",
    "Greige",
    "Stock & Fresh Order",
  ],
  applications: [
    "Cargo Pants",
    "Puffer Jackets",
    "Raincoat",
    "Windbreaker",
    "Outdoor",
    "Active Wear",
    "Underwear",
    "Golfwear",
    "Shapewear",
    "Swimwear",
    "Cycling Clothes",
    "Functional Apparel",
  ],
  heroSlides: [
  {
    title: "Premium Textile Manufacturing",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Trusted Garment Supply Chain",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
  },
],
};
export function mergeContent(
  c: Partial<KaiaContent> | null | undefined
): KaiaContent {
  return {
    ...defaultKaiaContent,
    ...(c || {}),
    company: { ...defaultKaiaContent.company, ...(c?.company || {}) },
    hero: { ...defaultKaiaContent.hero, ...(c?.hero || {}) },
    visionMission: Array.isArray(c?.visionMission)
      ? c.visionMission
      : defaultKaiaContent.visionMission,
    stats: Array.isArray(c?.stats) ? c.stats : defaultKaiaContent.stats,
    services: Array.isArray(c?.services)
      ? c.services
      : defaultKaiaContent.services,
    products: Array.isArray(c?.products)
      ? c.products
      : defaultKaiaContent.products,
    productTags: Array.isArray(c?.productTags)
      ? c.productTags
      : defaultKaiaContent.productTags,
    applications: Array.isArray(c?.applications)
      ? c.applications
      : defaultKaiaContent.applications,
  };
}

  
