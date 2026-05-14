import KaiaLandingPage from "@/components/KaiaLandingPage";
import { getKaiaContent } from "@/lib/supabase";
import { organizationSchema, productSchema } from "@/lib/schema";
export const revalidate = 60;
export default async function HomePage() {
  const content = await getKaiaContent();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema(content)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema(content)),
        }}
      />
      <KaiaLandingPage content={content} />
    </>
  );
}
