import React, { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchDemoByToken } from "@/lib/growb-demo-server";
import { hasDemoTemplate, type DemoSiteConfig } from "@/lib/growb-demo-types";
import { isDemoPreviewQueryValue } from "@/lib/demo-signals";
import { DemoErrorState } from "@/components/demo/demo-error-state";
import { DemoExpiredState } from "@/components/demo/demo-expired-state";
import { DemoPreviewBar } from "@/components/demo/demo-preview-bar";
import { DemoSignalTracker } from "@/components/demo/demo-signal-tracker";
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
  return isDemoPreviewQueryValue(searchParams?.preview);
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

function renderDemoTemplate(
  config: DemoSiteConfig,
  lang?: string | string[]
): React.ReactNode | null {
  switch (config.sector) {
    case "yol_yardim":
      return <YolYardimTemplate config={config} />;
    case "tasimacilik":
      return <TasimacilikTemplate config={config} />;
    case "saglik":
      return <SaglikTemplate config={config} />;
    case "yapi_is_makinesi":
      return <YapiIsMakinesiTemplate config={config} />;
    case "dis_klinigi":
      return <DisKlinigiTemplate config={config} />;
    case "gayrimenkul":
      return <GayrimenkulTemplate config={config} />;
    case "e_ticaret":
      return <ETicaretTemplate config={config} />;
    case "uretim_ihracat":
      return <UretimIhracatTemplate config={config} initialLang={resolveDemoLang(lang)} />;
    case "egitim":
      return <EgitimTemplate config={config} />;
    default:
      return null;
  }
}

export default async function DemoPage({ params, searchParams }: DemoPageProps) {
  const preview = isPreviewRequest(searchParams);
  const result = await getDemoForRequest(params.token, preview);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "expired") {
    const expiredView = <DemoExpiredState code={result.code} contact={result.contact} />;
    if (result.code === "DEMO_EXPIRED" && !preview) {
      return <DemoSignalTracker token={params.token.trim()}>{expiredView}</DemoSignalTracker>;
    }
    return expiredView;
  }

  if (result.status === "error") {
    return <DemoErrorState />;
  }

  const { demo } = result;
  const template = renderDemoTemplate(demo.config, searchParams?.lang);

  if (!template) {
    notFound();
  }

  const demoContent = (
    <>
      <DemoPreviewBar
        businessName={demo.businessName}
        expiresAt={demo.expiresAt}
        remainingSeconds={demo.remainingSeconds}
        startsWhenSent={demo.startsWhenSent}
        isPreview={preview}
        contact={demo.contact}
      />
      {template}
    </>
  );

  if (preview) {
    return demoContent;
  }

  return <DemoSignalTracker token={demo.token}>{demoContent}</DemoSignalTracker>;
}
