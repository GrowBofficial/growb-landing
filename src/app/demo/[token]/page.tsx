import React, { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchDemoByToken } from "@/lib/growb-demo-server";
import { hasDemoTemplate } from "@/lib/growb-demo-types";
import { DemoErrorState } from "@/components/demo/demo-error-state";
import { DemoExpiredState } from "@/components/demo/demo-expired-state";
import { DemoPreviewBar } from "@/components/demo/demo-preview-bar";
import { DisKlinigiTemplate } from "@/components/demo/dis-klinigi-template";
import { ETicaretTemplate } from "@/components/demo/e-ticaret/e-ticaret-template";
import { EgitimTemplate } from "@/components/demo/egitim/egitim-template";
import { GayrimenkulTemplate } from "@/components/demo/gayrimenkul-template";
import { SaglikTemplate } from "@/components/demo/saglik-template";
import { TasimacilikTemplate } from "@/components/demo/tasimacilik-template";
import { YapiIsMakinesiTemplate } from "@/components/demo/yapi-is-makinesi-template";
import { YolYardimTemplate } from "@/components/demo/yol-yardim-template";
import { UretimIhracatTemplate } from "@/components/demo/uretim-ihracat/uretim-ihracat-template";
import { resolveDemoLang } from "@/components/demo/uretim-ihracat/uretim-i18n";

export const dynamic = "force-dynamic";

interface DemoPageProps {
  params: {
    token: string;
  };
  searchParams?: {
    preview?: string | string[];
    lang?: string | string[];
  };
}

function isPreviewRequest(searchParams?: { preview?: string | string[] }): boolean {
  const value = searchParams?.preview;
  if (Array.isArray(value)) {
    return value.includes("1");
  }
  return value === "1";
}

// Per-request memoization so generateMetadata and DemoPage share one upstream fetch
// (prevents incrementing view_count twice on a single non-preview visit).
const getDemoForRequest = cache(async (token: string, preview: boolean) => {
  return fetchDemoByToken(token, { preview });
});

export async function generateMetadata({ params, searchParams }: DemoPageProps): Promise<Metadata> {
  const preview = isPreviewRequest(searchParams);
  const result = await getDemoForRequest(params.token, preview);

  const noIndexRobots: Metadata["robots"] = {
    index: false,
    follow: false,
  };

  if (result.status === "ok" && hasDemoTemplate(result.demo.config.sector)) {
    return {
      title: `${result.demo.businessName} — Web Sitesi Önizlemesi`,
      description: result.demo.config.tagline,
      robots: noIndexRobots,
    };
  }

  if (result.status === "expired") {
    return {
      title:
        result.code === "DEMO_REVOKED"
          ? "İptal Edilen Demo Bağlantısı"
          : "Süresi Dolan Demo Bağlantısı",
      description: "Bu geçici web sitesi önizleme bağlantısı artık aktif değil.",
      robots: noIndexRobots,
    };
  }

  return {
    title: "Web Sitesi Önizlemesi",
    description: "GrowB Dijital geçici web sitesi önizlemesi.",
    robots: noIndexRobots,
  };
}

export default async function DemoPage({ params, searchParams }: DemoPageProps) {
  const preview = isPreviewRequest(searchParams);
  const result = await getDemoForRequest(params.token, preview);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "expired") {
    return <DemoExpiredState code={result.code} />;
  }

  if (result.status === "error") {
    return <DemoErrorState />;
  }

  const { demo } = result;

  switch (demo.config.sector) {
    case "yol_yardim":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <YolYardimTemplate config={demo.config} />
        </>
      );

    case "tasimacilik":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <TasimacilikTemplate config={demo.config} />
        </>
      );

    case "saglik":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <SaglikTemplate config={demo.config} />
        </>
      );

    case "yapi_is_makinesi":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <YapiIsMakinesiTemplate config={demo.config} />
        </>
      );

    case "dis_klinigi":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <DisKlinigiTemplate config={demo.config} />
        </>
      );

    case "gayrimenkul":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <GayrimenkulTemplate config={demo.config} />
        </>
      );

    case "e_ticaret":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <ETicaretTemplate config={demo.config} />
        </>
      );

    case "uretim_ihracat":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <UretimIhracatTemplate
            config={demo.config}
            initialLang={resolveDemoLang(searchParams?.lang)}
          />
        </>
      );

    case "egitim":
      return (
        <>
          <DemoPreviewBar
            businessName={demo.businessName}
            expiresAt={demo.expiresAt}
            remainingSeconds={demo.remainingSeconds}
            isPreview={preview}
          />
          <EgitimTemplate config={demo.config} />
        </>
      );

    default:
      notFound();
  }
}
