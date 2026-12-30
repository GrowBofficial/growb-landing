export const DEFAULT_PANEL_FRAME_ANCESTOR = "https://admin.growbdijital.com";

const REPORT_BY_ID_PATH_REGEX = /^\/rapor\/[^/]+\/?$/;

export function isReportByIdPathname(pathname: string): boolean {
  return REPORT_BY_ID_PATH_REGEX.test(pathname);
}

export function isPanelReportRequest(pathname: string, searchParams: URLSearchParams): boolean {
  return isReportByIdPathname(pathname) && searchParams.get("gorunum") === "panel";
}

export function parseReportFrameAncestors(rawEnv?: string | null): string[] {
  const origins: string[] = [DEFAULT_PANEL_FRAME_ANCESTOR];
  const seen = new Set<string>(origins);

  if (!rawEnv || !rawEnv.trim()) {
    return origins;
  }

  for (const token of rawEnv.split(/[\s,]+/)) {
    const trimmed = token.trim();
    if (!trimmed) continue;

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        continue;
      }
      if (parsed.username || parsed.password) {
        continue;
      }
      const origin = parsed.origin;
      if (!seen.has(origin)) {
        seen.add(origin);
        origins.push(origin);
      }
    } catch {
      // Ignore malformed origins
    }
  }

  return origins;
}

export function buildContentSecurityPolicy(options: {
  isDev: boolean;
  frameAncestors: string;
}): string {
  const scriptSrcDev = options.isDev ? " 'unsafe-eval'" : "";
  return [
    "default-src 'self';",
    `script-src 'self' 'unsafe-inline'${scriptSrcDev} https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms https://scripts.clarity.ms;`,
    "style-src 'self' 'unsafe-inline';",
    "img-src 'self' data: blob: https://images.unsplash.com https://growbdijital.com https://www.facebook.com https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com;",
    "font-src 'self' data:;",
    "connect-src 'self' https://api.telegram.org https://api.resend.com https://www.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.facebook.com https://*.clarity.ms https://c.bing.com;",
    `frame-ancestors ${options.frameAncestors};`,
    "base-uri 'self';",
    "form-action 'self';",
    "object-src 'none';",
  ].join(" ");
}

export function resolveFramingHeaders(options: {
  pathname: string;
  searchParams: URLSearchParams;
  isDev?: boolean;
  reportFrameAncestorsEnv?: string | null;
}): {
  contentSecurityPolicy: string;
  xFrameOptions: string | null;
} {
  const isDev = options.isDev ?? process.env.NODE_ENV !== "production";

  if (isPanelReportRequest(options.pathname, options.searchParams)) {
    const ancestors = parseReportFrameAncestors(options.reportFrameAncestorsEnv);
    return {
      contentSecurityPolicy: buildContentSecurityPolicy({
        isDev,
        frameAncestors: ancestors.join(" "),
      }),
      xFrameOptions: null,
    };
  }

  return {
    contentSecurityPolicy: buildContentSecurityPolicy({
      isDev,
      frameAncestors: "'self'",
    }),
    xFrameOptions: "SAMEORIGIN",
  };
}
