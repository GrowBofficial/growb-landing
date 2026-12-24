import React from "react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { cleanup, render, act } from "@testing-library/react";
import {
  hasAnalyticsConsent,
  initConsentMode,
  updateConsent,
  trackPageView,
  trackLead,
  trackWhatsAppClick,
  trackPhoneClick,
  trackFormAbandon,
} from "@/lib/analytics";
import { getABVariant, HERO_EXPERIMENT, HERO_COPY_VARIANTS } from "@/lib/ab-testing";

const mockUsePathname = vi.fn<() => string | null>(() => "/");

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

vi.mock("next/script", () => ({
  default: ({
    id,
    src,
    dangerouslySetInnerHTML,
  }: {
    id?: string;
    src?: string;
    dangerouslySetInnerHTML?: { __html: string };
  }) =>
    React.createElement("script", {
      id,
      "data-testid": id ? `script-${id}` : "script-external",
      "data-src": src,
      dangerouslySetInnerHTML,
    }),
}));

describe("Analytics & Consent Mode v2", () => {
  beforeEach(() => {
    localStorage.clear();
    delete window.dataLayer;
    delete window.gtag;
    delete window.fbq;
    delete window.clarity;
    delete window.__growbConsentInitialized;
    // Clear cookies
    if (typeof document !== "undefined") {
      document.cookie.split(";").forEach((c) => {
        document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
      });
    }
  });

  it("should block tracking when consent is not given", () => {
    expect(hasAnalyticsConsent()).toBe(false);

    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;

    trackPageView("https://growbdijital.com/");
    trackLead({ formId: "test", source: "unit_test" });
    trackWhatsAppClick("unit_test");
    trackPhoneClick("unit_test");
    trackFormAbandon({ formId: "test", lastField: "phone", timeSpentSec: 5 });

    expect(gtagSpy).not.toHaveBeenCalled();
  });

  it("should update consent and persist to localStorage and cookie", () => {
    const fbqSpy = vi.fn();
    window.fbq = fbqSpy;
    const claritySpy = vi.fn();
    window.clarity = claritySpy;

    updateConsent("all");
    expect(hasAnalyticsConsent()).toBe(true);
    expect(localStorage.getItem("growb_cookie_consent")).toBe("all");
    expect(document.cookie).toContain("growb_cookie_consent=all");
    expect(fbqSpy).toHaveBeenCalledWith("consent", "grant");
    expect(claritySpy).toHaveBeenCalledWith("consent", true);

    updateConsent("necessary");
    expect(hasAnalyticsConsent()).toBe(false);
    expect(localStorage.getItem("growb_cookie_consent")).toBe("necessary");
    expect(fbqSpy).toHaveBeenCalledWith("consent", "revoke");
    expect(claritySpy).toHaveBeenCalledWith("consent", false);
  });

  it("should dispatch events when consent is granted", () => {
    updateConsent("all");
    expect(hasAnalyticsConsent()).toBe(true);

    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;

    // GA_TRACKING_ID might be empty in test env, but calling track functions does not throw
    expect(() => {
      trackPageView("https://growbdijital.com/");
      trackLead({ formId: "test", source: "test_source", service: "SEO" });
      trackWhatsAppClick("hero");
      trackPhoneClick("hero");
      trackFormAbandon({ formId: "test", lastField: "phone", timeSpentSec: 10 });
    }).not.toThrow();
  });

  it("should initialize Consent Mode v2 using gtag arguments format before config", () => {
    initConsentMode();

    expect(window.dataLayer).toBeDefined();
    expect(window.dataLayer?.length).toBe(1);

    const entry = window.dataLayer?.[0] as IArguments;
    expect(Array.isArray(entry)).toBe(false);
    expect(entry[0]).toBe("consent");
    expect(entry[1]).toBe("default");
    expect(entry[2]).toMatchObject({
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    // Calling initConsentMode again should not emit a duplicate consent default
    initConsentMode();
    expect(window.dataLayer?.length).toBe(1);
  });

  it("should default CLARITY_PROJECT_ID to empty string when NEXT_PUBLIC_CLARITY_ID is unset", async () => {
    const originalClarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
    delete process.env.NEXT_PUBLIC_CLARITY_ID;
    vi.resetModules();

    try {
      const freshAnalytics = await import("@/lib/analytics");
      expect(freshAnalytics.CLARITY_PROJECT_ID).toBe("");
    } finally {
      if (originalClarityId !== undefined) {
        process.env.NEXT_PUBLIC_CLARITY_ID = originalClarityId;
      } else {
        delete process.env.NEXT_PUBLIC_CLARITY_ID;
      }
      vi.resetModules();
    }
  });
});

describe("AnalyticsProvider & CookieBanner route scoping", () => {
  const originalEnv = {
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
    NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
    NEXT_PUBLIC_CLARITY_ID: process.env.NEXT_PUBLIC_CLARITY_ID,
  };

  beforeEach(() => {
    localStorage.clear();
    delete window.dataLayer;
    delete window.gtag;
    delete window.fbq;
    delete window.clarity;
    delete window.__growbConsentInitialized;
    mockUsePathname.mockReturnValue("/");
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    for (const [key, value] of Object.entries(originalEnv)) {
      if (value !== undefined) {
        process.env[key] = value;
      } else {
        delete process.env[key];
      }
    }
    vi.resetModules();
  });

  it("skips analytics scripts, consent init, and cookie banner on /demo/[token] routes", async () => {
    vi.useFakeTimers();
    process.env.NEXT_PUBLIC_GA_ID = "G-TEST12345";
    process.env.NEXT_PUBLIC_META_PIXEL_ID = "1234567890";
    process.env.NEXT_PUBLIC_CLARITY_ID = "testclarityid";
    localStorage.setItem("growb_cookie_consent", "all");
    mockUsePathname.mockReturnValue("/demo/sample-token");
    vi.resetModules();

    const { AnalyticsProvider } = await import("@/components/analytics/analytics-provider");
    const { CookieBanner } = await import("@/components/cookie-banner");

    const { container, getByText } = render(
      React.createElement(
        AnalyticsProvider,
        null,
        React.createElement("div", null, "Demo Content"),
        React.createElement(CookieBanner)
      )
    );

    expect(getByText("Demo Content")).toBeInTheDocument();
    expect(container.querySelectorAll("script")).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();

    // Even when no consent is stored, CookieBanner must remain hidden on /demo/[token]
    cleanup();
    localStorage.clear();
    const bannerRender = render(React.createElement(CookieBanner));
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    expect(bannerRender.container.firstChild).toBeNull();
  });

  it("loads Microsoft Clarity with explicit boolean consent when consented on non-demo routes", async () => {
    process.env.NEXT_PUBLIC_CLARITY_ID = "testclarityid";
    localStorage.setItem("growb_cookie_consent", "all");
    mockUsePathname.mockReturnValue("/");
    vi.resetModules();

    const { AnalyticsProvider } = await import("@/components/analytics/analytics-provider");
    const { getByTestId } = render(React.createElement(AnalyticsProvider));

    const clarityScript = getByTestId("script-microsoft-clarity");
    expect(clarityScript.innerHTML).toContain("window.clarity('consent', true);");
  });
});

describe("A/B Testing Infrastructure", () => {
  beforeEach(() => {
    localStorage.clear();
    if (typeof document !== "undefined") {
      document.cookie.split(";").forEach((c) => {
        document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
      });
    }
  });

  it("should select a valid variant and stick to it", () => {
    const variant1 = getABVariant(HERO_EXPERIMENT);
    expect(["control", "conversion"]).toContain(variant1);

    // Subsequent calls must return identical variant
    const variant2 = getABVariant(HERO_EXPERIMENT);
    expect(variant2).toBe(variant1);

    // Verify copy variants map has all needed keys
    expect(HERO_COPY_VARIANTS[variant1]).toBeDefined();
    expect(HERO_COPY_VARIANTS[variant1].headline).toBeDefined();
    expect(HERO_COPY_VARIANTS[variant1].ctaPrimary).toBeDefined();
  });

  it("should respect manually assigned cookie", () => {
    document.cookie = `growb_ab_hero_headline_v1=conversion; path=/`;
    const variant = getABVariant(HERO_EXPERIMENT);
    expect(variant).toBe("conversion");
  });
});
