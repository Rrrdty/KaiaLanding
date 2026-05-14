import Image from "next/image";
import type { KaiaContent } from "@/types/content";
import Button from "@/components/ui/Button";
import TextileIcon from "@/components/ui/TextileIcon";
import HeroSlider from "@/components/HeroSlider";
export default function KaiaLandingPage({ content }: { content: KaiaContent }) {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 font-black text-[#0B2B4C]">
              {content.company.logo ? (
  <img
    src={content.company.logo}
    alt={content.company.brand}
    className="h-16 w-16 rounded-2xl object-contain bg-white p-1"
  />
) : (
  <div className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-sky-100 font-black text-[#0B2B4C]">
    <span className="relative">K</span>
  </div>
)}
            </div>
            <div>
              <p className="text-lg font-black">{content.company.brand}</p>
              <p className="text-xs text-slate-500">{content.company.name}</p>
            </div>
          </a>
          <nav className="hidden gap-7 text-sm font-semibold text-slate-600 lg:flex">
            {[
              "Home",
              "Overview",
              "Services",
              "Products",
              "Applications",
              "Contact",
            ].map((i) => (
              <a
                key={i}
                href={`#${i.toLowerCase()}`}
                className="hover:text-sky-600"
              >
                {i}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white md:inline-flex"
          >
            Contact Sales
          </a>
        </div>
      </header>
      <section
        id="home"
        className="relative overflow-hidden bg-[#EEF8FF] px-6 py-24 md:py-32"
      >
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-200/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-bold text-sky-700">
              {content.hero.eyebrow}
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight text-[#0B2B4C] md:text-7xl">
              {content.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {content.hero.subtitle}
            </p>
            <p className="mt-4 text-sm font-black uppercase tracking-[0.2em] text-sky-600">
              “{content.company.tagline}”
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button>{content.hero.primaryCta}</Button>
              <Button variant="outline">{content.hero.secondaryCta}</Button>
            </div>
          </div>
          <HeroSlider slides={content.heroSlides} />
        </div>
      </section>
      <section id="overview" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] bg-[#0B2B4C] p-8 text-white shadow-xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-300">
              Company Overview
            </p>
            <h2 className="text-4xl font-black">
              Established for end-to-end textile & garment business in
              Indonesia.
            </h2>
            <p className="mt-5 text-slate-300">
              Alamat: {content.company.location}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {content.visionMission.map((v, i) => (
              <article
                key={v.title}
                className="rounded-[2rem] border border-sky-100 bg-sky-50 p-7"
              >
                <p className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-white font-black text-sky-600">
                  {i + 1}
                </p>
                <h3 className="text-2xl font-black text-[#0B2B4C]">
                  {v.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {v.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="services" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
            Services
          </p>
          <h2 className="mb-10 text-4xl font-black text-[#0B2B4C] md:text-5xl">
            From material sourcing to product development.
          </h2>
          <div className="grid gap-5 md:grid-cols-4">
            {content.services.map((s) => (
              <article
                key={s.title}
                className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm"
              >
                <TextileIcon type={s.icon} />
                <h3 className="mt-6 text-xl font-black text-[#0B2B4C]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {s.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="products" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
            Products
          </p>
          <h2 className="mb-8 text-4xl font-black text-[#0B2B4C] md:text-5xl">
            Fabric categories for apparel, home furnishing, and functional
            needs.
          </h2>
          <div className="mb-8 flex flex-wrap gap-2">
            {content.productTags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-bold text-sky-700"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {content.products.map((p) => (
              <article
                key={p.name}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-sky-100"
              >
                <div className="relative h-56">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover transition group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <p className="mb-3 w-fit rounded-full bg-sky-100 px-3 py-1 text-xs font-black uppercase text-sky-700">
                    {p.category}
                  </p>
                  <h3 className="text-xl font-black text-[#0B2B4C]">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {p.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="applications" className="bg-[#EEF8FF] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-sky-600">
              Application Area
            </p>
            <h2 className="text-4xl font-black text-[#0B2B4C] md:text-5xl">
              Textile applications for woven and knitted product lines.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {content.applications.map((a, i) => (
              <div
                key={a}
                className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-sky-100"
              >
                <span className="mb-2 block text-sky-500">
                  #{String(i + 1).padStart(2, "0")}
                </span>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="contact"
        className="bg-gradient-to-br from-sky-500 to-cyan-400 px-6 py-20 text-center"
      >
        <h2 className="text-4xl font-black text-[#0B2B4C] md:text-6xl">
          Ready to discuss your textile requirement?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-slate-800">
          Kirim kebutuhan material, aplikasi produk, volume, warna, dan target
          penggunaan.
        </p>
        <div className="mt-8">
          <a
  href={`https://wa.me/${content.company.whatsapp}?text=${encodeURIComponent(
    "Hallo Admin KAIA, apakah saya bisa mendapatkan informasi terkait KAIA?"
  )}`}
  target="_blank"
  rel="noopener noreferrer"
>
  <Button>Start Inquiry</Button>
</a>
        </div>
      </section>
      <footer className="bg-white px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-sky-100 pt-8 text-sm text-slate-500 md:flex-row">
          <p>
            © 2026 {content.company.name}. {content.company.tagline}.
          </p>
          <p>{content.company.location}</p>
        </div>
      </footer>
    </main>
  );
}
