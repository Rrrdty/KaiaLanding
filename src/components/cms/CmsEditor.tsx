"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase";
import {
  KAIA_CONTENT_ID,
  defaultKaiaContent,
  mergeContent,
} from "@/data/kaia-content";
import type { KaiaContent } from "@/types/content";
import Button from "@/components/ui/Button";

type Tab =
  | "company"
  | "hero"
  | "heroSlides"
  | "visionMission"
  | "stats"
  | "services"
  | "products"
  | "productTags"
  | "applications";

const tabs = [
  "company",
  "hero",
  "heroSlides",
  "visionMission",
  "stats",
  "services",
  "products",
  "productTags",
  "applications",
] as const;

function Input({
  label,
  value,
  onChange,
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  const c =
    "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200";

  return (
    <label className="grid gap-1 text-sm font-semibold text-slate-700">
      {label}
      {textarea ? (
        <textarea
          rows={4}
          className={c}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className={c}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

export default function CmsEditor() {
  const supabase = createBrowserSupabase();

  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("Loading...");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);
  const [tab, setTab] = useState<Tab>("company");
  const [content, setContent] = useState<KaiaContent>(defaultKaiaContent);

  function showToast(
    message: string,
    type: "success" | "error" | "info" = "info",
  ) {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  }

  async function uploadImage(file: File, folder: string) {
    const fileExt = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("kaia-assets")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      showToast(`Upload gagal: ${error.message}`, "error");
      return "";
    }

    const { data } = supabase.storage
      .from("kaia-assets")
      .getPublicUrl(fileName);

    showToast("Gambar berhasil diupload", "success");
    return data.publicUrl;
  }

  useEffect(() => {
    (async () => {
      const { data: s } = await supabase.auth.getSession();
      setLogged(!!s.session);

      const { data } = await supabase
        .from("site_content")
        .select("content")
        .eq("id", KAIA_CONTENT_ID)
        .single();

      if (data?.content) {
        setContent(mergeContent(data.content));
        setStatus("Content loaded from Supabase");
      } else {
        setStatus("Using default content");
      }
    })();
  }, []);

  async function login() {
    setStatus("Logging in...");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      showToast(`Login gagal: ${error.message}`, "error");
      return;
    }

    setLogged(true);
    setStatus("Login berhasil");
  }

  async function save() {
    setStatus("Saving...");

    const { error } = await supabase.from("site_content").upsert({
      id: KAIA_CONTENT_ID,
      content,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      setStatus("Save gagal");
      showToast(`Save gagal: ${error.message}`, "error");
      return;
    }

    setStatus("Content berhasil disimpan");
    showToast("Content berhasil disimpan ke Supabase", "success");
  }

  async function logout() {
    await supabase.auth.signOut();
    setLogged(false);
  }

  const updateCompany = (k: keyof KaiaContent["company"], v: string) =>
    setContent({ ...content, company: { ...content.company, [k]: v } });

  const updateHero = (k: keyof KaiaContent["hero"], v: string) =>
    setContent({ ...content, hero: { ...content.hero, [k]: v } });

  const updateObj = (
    section: "services" | "products" | "stats" | "visionMission" | "heroSlides",
    i: number,
    k: string,
    v: string,
  ) => {
    const arr = [...(((content as any)[section] || []) as any[])];
    arr[i] = { ...arr[i], [k]: v };
    setContent({ ...content, [section]: arr });
  };

  const del = (
    section:
      | "services"
      | "products"
      | "stats"
      | "visionMission"
      | "productTags"
      | "applications"
      | "heroSlides",
    i: number,
  ) =>
    setContent({
      ...content,
      [section]: (((content as any)[section] || []) as any[]).filter(
        (_, x) => x !== i,
      ),
    });

  const updateString = (
    section: "productTags" | "applications",
    i: number,
    v: string,
  ) => {
    const arr = [...(((content as any)[section] || []) as string[])];
    arr[i] = v;
    setContent({ ...content, [section]: arr });
  };

  if (!logged) {
    return (
      <main className="min-h-screen bg-slate-100 px-6 py-10">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="text-3xl font-black text-[#0B2B4C]">
            Login CMS KAIA B2B
          </h1>
          <p className="mt-3 text-slate-600">
            Gunakan user dari Supabase Authentication.
          </p>
          <div className="mt-8 grid gap-4">
            <Input label="Email" value={email} onChange={setEmail} />
            <Input label="Password" value={password} onChange={setPassword} />
            <Button onClick={login}>Login</Button>
          </div>
          <p className="mt-5 text-sm text-slate-500">{status}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">
      {toast && (
        <div className="fixed left-1/2 top-6 z-[9999] -translate-x-1/2">
          <div
            className={`rounded-2xl px-5 py-4 text-sm font-bold text-white shadow-2xl ${
              toast.type === "success"
                ? "bg-emerald-500"
                : toast.type === "error"
                  ? "bg-red-500"
                  : "bg-sky-500"
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-black">KAIA B2B CMS</p>
            <p className="text-xs text-slate-500">Supabase Database Editor</p>
          </div>
          <div className="flex gap-2">
            <a
              href="/"
              className="rounded-xl border px-4 py-3 text-sm font-bold"
            >
              View Website
            </a>
            <Button onClick={save}>Save</Button>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 rounded-3xl bg-[#0B2B4C] p-8 text-white">
            <h1 className="text-4xl font-black">CRUD Konten Landing Page</h1>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  tab === t ? "bg-sky-500 text-white" : "bg-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl">
            {tab === "company" && (
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Name"
                  value={content.company.name}
                  onChange={(v) => updateCompany("name", v)}
                />
                <Input
                  label="Brand"
                  value={content.company.brand}
                  onChange={(v) => updateCompany("brand", v)}
                />
                <div className="md:col-span-2">
                  <ImageUploadInput
                    label="Company Logo"
                    value={(content.company as any).logo || ""}
                    onChange={(v) => updateCompany("logo" as any, v)}
                    onUpload={(file) => uploadImage(file, "logos")}
                  />
                </div>
                <Input
                  label="WhatsApp Number Contact"
                  value={content.company.whatsapp}
                  onChange={(v) => updateCompany("whatsapp", v)}
                  />
                <Input
                  label="Tagline"
                  value={content.company.tagline}
                  onChange={(v) => updateCompany("tagline", v)}
                />
                <Input
                  label="Website"
                  value={content.company.website}
                  onChange={(v) => updateCompany("website", v)}
                />
                <Input
                  label="Location"
                  value={content.company.location}
                  onChange={(v) => updateCompany("location", v)}
                />
              </div>
            )}

            {tab === "hero" && (
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Eyebrow"
                  value={content.hero.eyebrow}
                  onChange={(v) => updateHero("eyebrow", v)}
                />
                <Input
                  label="Title"
                  value={content.hero.title}
                  onChange={(v) => updateHero("title", v)}
                />
                <Input
                  label="Subtitle"
                  textarea
                  value={content.hero.subtitle}
                  onChange={(v) => updateHero("subtitle", v)}
                />
                <Input
                  label="Primary CTA"
                  value={content.hero.primaryCta}
                  onChange={(v) => updateHero("primaryCta", v)}
                />
                <Input
                  label="Secondary CTA"
                  value={content.hero.secondaryCta}
                  onChange={(v) => updateHero("secondaryCta", v)}
                />
              </div>
            )}

            {tab === "heroSlides" && (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {(((content as any).heroSlides || []) as any[]).map(
                  (item, i) => (
                    <div
                      key={i}
                      className="flex flex-col gap-4 rounded-3xl border border-slate-300 bg-[#F1F5F9] p-5 shadow-sm"
                    >
                      <Input
                        label="Slide Title"
                        value={item.title}
                        onChange={(v) => updateObj("heroSlides", i, "title", v)}
                      />
                      <ImageUploadInput
                        label="Slide Image"
                        value={item.image}
                        onChange={(v) => updateObj("heroSlides", i, "image", v)}
                        onUpload={(file) => uploadImage(file, "hero-slides")}
                      />
                      <Button
                        variant="danger"
                        onClick={() => del("heroSlides", i)}
                      >
                        Delete
                      </Button>
                    </div>
                  ),
                )}

                <Button
                  className="w-fit"
                  onClick={() =>
                    setContent({
                      ...content,
                      heroSlides: [
                        ...(((content as any).heroSlides || []) as any[]),
                        { title: "New Slide", image: "" },
                      ],
                    } as any)
                  }
                >
                  + Add Slide
                </Button>
              </div>
            )}

            {["visionMission", "stats", "services", "products"].includes(
              tab,
            ) && (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {(((content as any)[tab] || []) as any[]).map((item, i) => (
                  <div
                    key={i}
                    className={`rounded-3xl border border-slate-300 bg-gradient-to-br from-slate-100 to-slate-200 p-5 shadow-sm transition hover:shadow-lg ${
                      tab === "products" ? "flex flex-col gap-4" : "grid gap-4"
                    }`}
                  >
                    {tab === "products" ? (
                      <>
                        <Input
                          label="Product Name"
                          value={item.name}
                          onChange={(v) => updateObj("products", i, "name", v)}
                        />
                        <Input
                          label="Category"
                          value={item.category}
                          onChange={(v) =>
                            updateObj("products", i, "category", v)
                          }
                        />
                        <ImageUploadInput
                          label="Product Image"
                          value={item.image}
                          onChange={(v) => updateObj("products", i, "image", v)}
                          onUpload={(file) => uploadImage(file, "products")}
                        />
                        <Input
                          label="Description"
                          textarea
                          value={item.desc}
                          onChange={(v) => updateObj("products", i, "desc", v)}
                        />
                      </>
                    ) : (
                      Object.keys(item).map((k) => (
                        <Input
                          key={k}
                          label={k.charAt(0).toUpperCase() + k.slice(1)}
                          textarea={["description", "desc"].includes(k)}
                          value={item[k]}
                          onChange={(v) => updateObj(tab as any, i, k, v)}
                        />
                      ))
                    )}
                    <Button variant="danger" onClick={() => del(tab as any, i)}>
                      Delete
                    </Button>
                  </div>
                ))}

                <Button
                  className="w-fit"
                  onClick={() => {
                    const tpl: any =
                      tab === "products"
                        ? {
                            name: "New Product",
                            category: "Category",
                            image:
                              "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
                            desc: "Description",
                          }
                        : tab === "services"
                          ? {
                              title: "New Service",
                              description: "Description",
                              icon: "pattern",
                            }
                          : tab === "stats"
                            ? { label: "New Stat", value: "0+" }
                            : {
                                title: "New Title",
                                description: "Description",
                              };

                    setContent({
                      ...content,
                      [tab]: [...(((content as any)[tab] || []) as any[]), tpl],
                    });
                  }}
                >
                  + Add
                </Button>
              </div>
            )}

            {["productTags", "applications"].includes(tab) && (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {(((content as any)[tab] || []) as string[]).map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <input
                      className="w-full rounded-xl border px-3 py-2"
                      value={item}
                      onChange={(e) =>
                        updateString(tab as any, i, e.target.value)
                      }
                    />
                    <Button variant="danger" onClick={() => del(tab as any, i)}>
                      Delete
                    </Button>
                  </div>
                ))}
                <Button
                  className="w-fit"
                  onClick={() =>
                    setContent({
                      ...content,
                      [tab]: [
                        ...(((content as any)[tab] || []) as string[]),
                        "New Item",
                      ],
                    })
                  }
                >
                  + Add
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function ImageUploadInput({
  label,
  value,
  onChange,
  onUpload,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onUpload: (file: File) => Promise<string>;
}) {
  const isLogo = label === "Company Logo";

  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-slate-700">{label}</label>

      <div className={isLogo ? "flex items-start gap-4" : "grid gap-2"}>
        {value && (
          <img
            src={value}
            alt={label}
            className={`rounded-2xl border border-slate-200 bg-white object-contain p-2 ${
              isLogo ? "h-24 w-24" : "h-40 w-full object-cover"
            }`}
          />
        )}

        <div className="flex-1 space-y-3">
          <input
            type="file"
            accept="image/*"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;

              const url = await onUpload(file);

              if (url) {
                onChange(url);
              }
            }}
          />

          <input
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Image URL"
          />
        </div>
      </div>
    </div>
  );
}
