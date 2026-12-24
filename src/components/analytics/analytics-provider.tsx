"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  GA_TRACKING_ID,
  META_PIXEL_ID,
  CLARITY_PROJECT_ID,
  initConsentMode,
  trackPageView,
  hasAnalyticsConsent,
} from "@/lib/analytics";

export const AnalyticsProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isDemoRoute = pathname?.startsWith("/demo/") ?? false;
  const [hasTrackingConsent, setHasTrackingConsent] = React.useState(false);

  // 1. Consent Mode v2'yi en basta baslat ve mevcut riza durumunu oku
  useEffect(() => {
    if (isDemoRoute) return;
    initConsentMode();
    setHasTrackingConsent(hasAnalyticsConsent());
  }, [isDemoRoute]);

  // 2. Sayfa degisimlerinde otomatik page_view gonder
  useEffect(() => {
    if (pathname && !isDemoRoute) {
      trackPageView(window.location.href);
    }
  }, [pathname, isDemoRoute]);

  // 3. Cerez onay tercihi degistiginde consent guncelle
  useEffect(() => {
    if (isDemoRoute) return;
    const handleConsentChange = () => {
      const consentGiven = hasAnalyticsConsent();
      setHasTrackingConsent(consentGiven);
      if (consentGiven && pathname) {
        trackPageView(window.location.href);
      }
    };

    window.addEventListener("cookie_consent_updated", handleConsentChange);
    return () => {
      window.removeEventListener("cookie_consent_updated", handleConsentChange);
    };
  }, [pathname, isDemoRoute]);

  if (isDemoRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {/* GA4 Script Yüklemesi (Sadece ID tanimlanmissa; Consent Mode v2 default daima config oncesinde calisir) */}
      {GA_TRACKING_ID && (
        <>
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
                if (!window.__growbConsentInitialized) {
                  var consentState = 'denied';
                  try {
                    if (window.localStorage.getItem('growb_cookie_consent') === 'all') {
                      consentState = 'granted';
                    }
                  } catch (e) {}
                  window.gtag('consent', 'default', {
                    analytics_storage: consentState,
                    ad_storage: consentState,
                    ad_user_data: consentState,
                    ad_personalization: consentState,
                    wait_for_update: 500,
                  });
                  window.__growbConsentInitialized = true;
                }
                window.gtag('js', new Date());
                window.gtag('config', ${JSON.stringify(GA_TRACKING_ID)}, {
                  send_page_view: false,
                });
              `,
            }}
          />
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_TRACKING_ID)}`}
          />
        </>
      )}

      {/* Meta Pixel Script Yüklemesi (Yalnızca açık rıza verildiyse yüklenir, aksi takdirde script hiç yüklenmez ve _fbp çerezi yazılmaz) */}
      {META_PIXEL_ID && hasTrackingConsent && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />
      )}

      {/* Microsoft Clarity (Yalnızca açık rıza verildiyse yüklenir; aksi takdirde _clck/_clsk çerezleri yazılmaz) */}
      {CLARITY_PROJECT_ID && hasTrackingConsent && (
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", ${JSON.stringify(CLARITY_PROJECT_ID)});
              window.clarity('consent', true);
            `,
          }}
        />
      )}

      {children}
    </>
  );
};
