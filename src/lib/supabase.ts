import { createClient } from "@supabase/supabase-js";
import { defaultKaiaContent, KAIA_CONTENT_ID, mergeContent } from "@/data/kaia-content";
import type { KaiaContent } from "@/types/content";
export function createBrowserSupabase(){const u=process.env.NEXT_PUBLIC_SUPABASE_URL; const k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY; if(!u||!k) throw new Error("Missing Supabase env"); return createClient(u,k)}
export async function getKaiaContent():Promise<KaiaContent>{const u=process.env.NEXT_PUBLIC_SUPABASE_URL; const k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY; if(!u||!k)return defaultKaiaContent; const supabase=createClient(u,k,{auth:{persistSession:false,autoRefreshToken:false}}); const {data,error}=await supabase.from("site_content").select("content").eq("id",KAIA_CONTENT_ID).single(); if(error||!data?.content)return defaultKaiaContent; return mergeContent(data.content as Partial<KaiaContent>)}
