import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DemoSignalTracker,
  resetDemoSignalTrackerForTests,
} from "@/components/demo/demo-signal-tracker";
import { DemoPreviewBar } from "@/components/demo/demo-preview-bar";
import { DisKlinigiTemplate } from "@/components/demo/dis-klinigi-template";
import { ETicaretTemplate } from "@/components/demo/e-ticaret/e-ticaret-template";
import { EgitimTemplate } from "@/components/demo/egitim/egitim-template";
import { GayrimenkulTemplate } from "@/components/demo/gayrimenkul-template";
import { SaglikTemplate } from "@/components/demo/saglik-template";
import { TasimacilikTemplate } from "@/components/demo/tasimacilik-template";
import { UretimIhracatTemplate } from "@/components/demo/uretim-ihracat/uretim-ihracat-template";
import { YapiIsMakinesiTemplate } from "@/components/demo/yapi-is-makinesi-template";
import { YolYardimTemplate } from "@/components/demo/yol-yardim-template";
import { isDemoSignalSectionId } from "@/lib/demo-signals";

const VALID_TOKEN = "aB3dE5fG7hI9jK1lM3nO5p";

function setDocumentVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    value: state,
  });
}

function getPostedPayloads(fetchMock: ReturnType<typeof vi.fn>) {
  return fetchMock.mock.calls.map(([, init]) => JSON.parse(String((init as RequestInit).body)));
}

describe("DemoSignalTracker", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(performance, "now").mockImplementation(() => Date.now());
    resetDemoSignalTrackerForTests();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    setDocumentVisibility("visible");
    window.history.replaceState(null, "", `/demo/${VALID_TOKEN}`);
  });

  afterEach(() => {
    resetDemoSignalTrackerForTests();
    vi.restoreAllMocks();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("does not send open while hidden, and starts once document becomes visible", async () => {
    setDocumentVisibility("hidden");
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    render(
      <DemoSignalTracker token={VALID_TOKEN}>
        <section data-demo-section="hero">Hero</section>
      </DemoSignalTracker>
    );

    expect(fetchMock).not.toHaveBeenCalled();

    setDocumentVisibility("visible");
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`/api/demos/${VALID_TOKEN}/signals`);
    expect(init.credentials).toBe("omit");
    expect(init.referrerPolicy).toBe("no-referrer");
    expect(init.keepalive).toBe(true);

    const payload = JSON.parse(String(init.body));
    expect(payload.seq).toBe(0);
    expect(payload.type).toBe("open");
    expect(payload.device).toMatch(/^(phone|computer)$/);
    expect(payload.viewId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
  });

  it("queues taps until open receives 204 and classifies call, whatsapp, and publish correctly", async () => {
    let resolveOpen!: (res: Response) => void;
    fetchMock.mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveOpen = resolve;
        })
    );
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    render(
      <DemoSignalTracker token={VALID_TOKEN}>
        <DemoPreviewBar
          businessName="Örnek İşletme"
          expiresAt={new Date(Date.now() + 3600_000).toISOString()}
          remainingSeconds={3600}
          contact={{ phone: "+905321112233" }}
        />
        <a href="tel:05321112233">Ara</a>
        <a href="https://wa.me/905321112233">WhatsApp</a>
      </DemoSignalTracker>
    );

    // Open is in flight; click publish before 204 arrives
    fireEvent.click(screen.getByRole("link", { name: /Bu siteyi yayına al/i }));
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Confirm open -> queued publish flushes with seq 1
    await act(async () => {
      resolveOpen(new Response(null, { status: 204 }));
      await Promise.resolve();
    });

    fireEvent.click(screen.getByRole("link", { name: /^Ara$/ }));
    fireEvent.click(screen.getByRole("link", { name: /^WhatsApp$/ }));

    const payloads = getPostedPayloads(fetchMock);
    expect(payloads.map((p) => [p.seq, p.type, p.target])).toEqual([
      [0, "open", undefined],
      [1, "tap", "publish"],
      [2, "tap", "call"],
      [3, "tap", "whatsapp"],
    ]);
    // All share the same viewId
    expect(new Set(payloads.map((p) => p.viewId)).size).toBe(1);
  });

  it("sends progress every 30 visible seconds and coalesces duplicate hide + pagehide callbacks", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    render(
      <DemoSignalTracker token={VALID_TOKEN}>
        <section data-demo-section="hero">Hero</section>
      </DemoSignalTracker>
    );

    await act(async () => {
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      vi.advanceTimersByTime(30_000);
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const firstProgress = getPostedPayloads(fetchMock)[1];
    expect(firstProgress.type).toBe("progress");
    expect(firstProgress.seq).toBe(1);
    expect(firstProgress.visibleMs).toBeGreaterThanOrEqual(30_000);

    // Advance 5 more seconds, then fire visibilitychange(hidden) + pagehide back-to-back
    await act(async () => {
      vi.advanceTimersByTime(5_000);
      setDocumentVisibility("hidden");
      document.dispatchEvent(new Event("visibilitychange"));
      window.dispatchEvent(new Event("pagehide"));
      await Promise.resolve();
    });

    // Only ONE progress event sent for the hide + pagehide pair
    expect(fetchMock).toHaveBeenCalledTimes(3);
    const secondProgress = getPostedPayloads(fetchMock)[2];
    expect(secondProgress.type).toBe("progress");
    expect(secondProgress.seq).toBe(2);
  });

  it("retries open with the exact same viewId and seq 0 when the first attempt fails", async () => {
    fetchMock
      .mockRejectedValueOnce(new Error("network down"))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    render(
      <DemoSignalTracker token={VALID_TOKEN}>
        <section data-demo-section="hero">Hero</section>
      </DemoSignalTracker>
    );

    await act(async () => {
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      vi.advanceTimersByTime(2_000);
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);

    const [first, second] = getPostedPayloads(fetchMock);
    expect(second).toEqual(first);
    expect(second.seq).toBe(0);
  });

  it("suppresses all tracking in preview mode, including after language changes", async () => {
    window.history.replaceState(null, "", `/demo/${VALID_TOKEN}?preview=1`);
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    render(
      <DemoSignalTracker token={VALID_TOKEN} isPreview={false}>
        <UretimIhracatTemplate
          config={{
            schemaVersion: 1,
            sector: "uretim_ihracat",
            businessName: "Anadolu Makine",
            tagline: "Endüstriyel üretim",
            city: "Konya",
            phone: "0532 111 22 33",
            whatsappPhone: "0532 111 22 33",
            primaryColor: "#1E3A8A",
            accentColor: "#D97706",
            products: ["CNC Parça"],
          }}
        />
      </DemoSignalTracker>
    );

    // Switch language to EN and back to TR; preview=1 must remain in URL and zero signals sent
    const enButtons = screen.getAllByRole("button", { name: "EN" });
    fireEvent.click(enButtons[0]!);
    expect(new URLSearchParams(window.location.search).get("preview")).toBe("1");
    expect(new URLSearchParams(window.location.search).get("lang")).toBe("en");

    await act(async () => {
      vi.advanceTimersByTime(35_000);
      await Promise.resolve();
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Demo template section markers across all nine sectors", () => {
  const base = {
    schemaVersion: 1 as const,
    businessName: "Örnek İşletme",
    tagline: "Kısa tanıtım cümlesi.",
    city: "Nevşehir",
    phone: "0532 111 22 33",
    whatsappPhone: "0532 111 22 33",
    primaryColor: "#1D4E4F",
    accentColor: "#D97706",
    aboutText: "Hakkımızda metni.",
  };

  function collectSections(container: HTMLElement): string[] {
    const ids = Array.from(container.querySelectorAll("[data-demo-section]"))
      .map((el) => el.getAttribute("data-demo-section"))
      .filter((v): v is string => Boolean(v));
    for (const id of ids) {
      expect(isDemoSignalSectionId(id), `Invalid section id: ${id}`).toBe(true);
    }
    return [...new Set(ids)];
  }

  it("marks valid contract sections on all nine templates", () => {
    const cases: Array<{ name: string; ui: React.ReactElement; expected: string[] }> = [
      {
        name: "yol_yardim",
        ui: (
          <YolYardimTemplate
            config={{
              ...base,
              sector: "yol_yardim",
              is24Hours: true,
              coverageAreas: ["Merkez"],
              services: ["Çekici"],
              vehicleTypes: ["Otomobil"],
            }}
          />
        ),
        expected: ["hero", "services", "coverage", "vehicles", "about", "footer", "contact"],
      },
      {
        name: "tasimacilik",
        ui: (
          <TasimacilikTemplate
            config={{
              ...base,
              sector: "tasimacilik",
              serviceModes: ["Evden Eve", "Şehirlerarası"],
              routes: ["Nevşehir - Ankara"],
              hasInsuredShipping: true,
              hasElevatorService: true,
              hasPackagingService: true,
            }}
          />
        ),
        expected: ["hero", "services", "about", "routes", "footer", "contact"],
      },
      {
        name: "saglik",
        ui: (
          <SaglikTemplate
            config={{
              ...base,
              sector: "saglik",
              services: ["Fizyoterapi"],
              people: [{ name: "İrem Karaca", title: "Fizyoterapist" }],
            }}
          />
        ),
        expected: ["hero", "services", "team", "about", "contact", "footer"],
      },
      {
        name: "yapi_is_makinesi",
        ui: (
          <YapiIsMakinesiTemplate
            config={{
              ...base,
              sector: "yapi_is_makinesi",
              services: ["Kazı"],
              machines: ["Ekskavatör"],
              coverageAreas: ["Merkez"],
              hasFreeSurvey: true,
            }}
          />
        ),
        expected: ["hero", "services", "machines", "coverage", "about", "footer", "contact"],
      },
      {
        name: "dis_klinigi",
        ui: (
          <DisKlinigiTemplate
            config={{
              ...base,
              sector: "dis_klinigi",
              services: ["Diş Muayenesi"],
              people: [{ name: "Dt. Ece Karahan" }],
            }}
          />
        ),
        expected: ["hero", "services", "team", "about", "contact", "footer"],
      },
      {
        name: "gayrimenkul",
        ui: (
          <GayrimenkulTemplate
            config={{
              ...base,
              sector: "gayrimenkul",
              services: ["Satış"],
              coverageAreas: ["Merkez"],
              listings: [{ title: "3+1 Daire" }],
            }}
          />
        ),
        expected: ["hero", "listings", "services", "coverage", "about", "footer", "contact"],
      },
      {
        name: "e_ticaret",
        ui: (
          <ETicaretTemplate
            config={{
              ...base,
              sector: "e_ticaret",
              categories: ["Zeytinyağı"],
              products: [{ name: "Erken Hasat 1L" }],
              deliveryInfo: "Aynı gün kargo.",
            }}
          />
        ),
        expected: ["hero", "categories", "products", "about", "contact", "delivery", "footer"],
      },
      {
        name: "egitim",
        ui: (
          <EgitimTemplate
            config={{
              ...base,
              sector: "egitim",
              courses: ["İngilizce", "Almanca"],
              people: [{ name: "Deniz Arslan" }],
              hasTrialLesson: true,
            }}
          />
        ),
        expected: ["hero", "courses", "team", "about", "footer", "contact"],
      },
      {
        name: "uretim_ihracat",
        ui: (
          <UretimIhracatTemplate
            config={{
              ...base,
              sector: "uretim_ihracat",
              products: ["Paslanmaz Tank"],
              capabilities: ["CNC Kesim"],
              certificates: ["ISO 9001"],
              exportCountries: ["Almanya"],
            }}
          />
        ),
        expected: [
          "hero",
          "products",
          "capabilities",
          "certificates",
          "exports",
          "about",
          "footer",
          "contact",
        ],
      },
    ];

    for (const item of cases) {
      const { container, unmount } = render(item.ui);
      const found = collectSections(container);
      expect(found, item.name).toEqual(item.expected);
      unmount();
    }
  });
});
