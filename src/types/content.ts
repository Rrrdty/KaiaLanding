export type Company = {
  name: string;
  brand: string;
  tagline: string;
  location: string;
  website: string;
  logo: string;
  whatsapp: string;
};
export type Hero = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
};
export type VisionMission = { title: string; description: string };
export type Stat = { label: string; value: string };
export type Service = { title: string; description: string; icon: string };
export type Product = {
  name: string;
  category: string;
  image: string;
  desc: string;
};
export type KaiaContent = {
  company: Company;
  hero: Hero;
  visionMission: VisionMission[];
  stats: Stat[];
  services: Service[];
  products: Product[];
  productTags: string[];
  applications: string[];
  heroSlides: HeroSlide[];
};

export type HeroSlide = {
  title: string;
  image: string;
};
