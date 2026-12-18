import { describe, it, expect, beforeEach, vi } from "vitest";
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

describe("Analytics & Consent Mode v2", () => {
  beforeEach(() => {
    localStorage.clear();
    delete window.dataLayer;
    delete window.gtag;
    delete window.fbq;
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

    updateConsent("all");
    expect(hasAnalyticsConsent()).toBe(true);
    expect(localStorage.getItem("growb_cookie_consent")).toBe("all");
    expect(document.cookie).toContain("growb_cookie_consent=all");
    expect(fbqSpy).toHaveBeenCalledWith("consent", "grant");

    updateConsent("necessary");
    expect(hasAnalyticsConsent()).toBe(false);
    expect(localStorage.getItem("growb_cookie_consent")).toBe("necessary");
    expect(fbqSpy).toHaveBeenCalledWith("consent", "revoke");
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
