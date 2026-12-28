import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const gayrimenkulSamples = [
  "gayrimenkul-konut-0026",
  "gayrimenkul-arsa-0027",
  "gayrimenkul-minimal-0028",
  "gayrimenkul-lightbrand-0029",
  "gayrimenkul-edgecases-0030",
];

for (const token of gayrimenkulSamples) {
  test(`${token} tüm ekranlarda mimari editöryal görünümle, erişilebilir ve gerçek verilerle açılır`, async ({
    page,
    baseURL,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`);
    });
    page.on("request", (req) => {
      if (new URL(req.url()).origin !== baseURL) errors.push(req.url());
    });

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const response = await page.goto(`/demo/${token}`);
      expect(response?.status()).toBe(200);
      expect(response?.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect(heading).toBeInViewport();

      // Skip-to-content keyboard accessibility
      await page.keyboard.press("Tab");
      await expect(page.getByText("Ana İçeriğe Atla")).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await expect(page.locator("a:focus, summary:focus")).toHaveCount(1);

      // Preview bar preserved
      await expect(page.getByText(/GrowB Önizleme/i)).toBeVisible();
      await expect(page.getByText(/Kalan süre:/i)).toBeVisible();

      // Zero running animations under reduced motion
      expect(
        await page.locator("main").evaluate((el) => el.getAnimations({ subtree: true }).length)
      ).toBe(0);

      // All images are local and loaded cleanly
      const imgs = await page.locator("main img").all();
      expect(imgs.length).toBeGreaterThanOrEqual(2);
      for (const img of imgs) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(
          0
        );
      }

      // First view: WhatsApp (or call if no WhatsApp) reachable immediately
      await page.evaluate(() => window.scrollTo(0, 0));
      const primaryRegion =
        viewport.width < 768
          ? page.locator("div.sticky.bottom-0")
          : page.locator("main section").first();
      const primaryTel = primaryRegion.locator('a[href^="tel:"]:visible').first();
      await expect(primaryTel).toBeInViewport();

      const primaryWhatsapp = primaryRegion.locator('a[href^="https://wa.me/"]:visible').first();

      // Owner guide section is always present
      await expect(
        page.getByRole("heading", { name: /Mülkünüzü satmak mı istiyorsunuz/i })
      ).toBeVisible();

      // Strict truth rule: no invented promises about profit, speed, or licence numbers
      await expect(page.locator("main")).not.toContainText(
        /yetki belgesi no|en hızlı satış|garantili kâr|en yüksek değer/i
      );

      // Zero duplicate service descriptions
      const serviceDescriptions = await page.locator("#hizmetler li p").allTextContents();
      const normalizedDescriptions = serviceDescriptions.map((d) => d.trim()).filter(Boolean);
      expect(new Set(normalizedDescriptions).size).toBe(normalizedDescriptions.length);

      if (token.includes("minimal")) {
        await expect(heading).toHaveText("Sade Emlak Ofisi");
        await expect(page.locator("#portfoy")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(primaryTel).toHaveAttribute("href", "tel:05334204290");
        await expect(page.locator("#bolgeler").getByText("Konya Merkez")).toBeVisible();
      } else {
        await expect(primaryWhatsapp).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling down
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1100));
          await expect(primaryWhatsapp).toBeInViewport();
          await expect(primaryTel).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        // Strict listing rule: NEVER put a photo inside the listings section
        await expect(page.locator("#portfoy img")).toHaveCount(0);

        if (token.includes("konut")) {
          await expect(heading).toHaveText("Kaya & Ortakları Gayrimenkul");
          await expect(page.locator("#portfoy li")).toHaveCount(8);
          await expect(page.locator("#portfoy").getByText("9.450.000 TL")).toBeVisible();
          const firstListingWa = page
            .locator("#portfoy li")
            .first()
            .locator('a[href^="https://wa.me/"]');
          const waHref = await firstListingWa.getAttribute("href");
          expect(decodeURIComponent(waHref ?? "")).toContain(
            "Gaziosmanpaşa’da Güney Cepheli, Geniş Balkonlu 3+1 Daire"
          );
        }

        if (token.includes("arsa")) {
          await expect(heading).toHaveText("Kapadokya Arazi ve Arsa Danışmanlığı");
          await expect(page.locator("#portfoy li")).toHaveCount(3);
          await expect(page.locator("#portfoy").getByText("Fiyat için sorun")).toHaveCount(3);
        }

        if (token.includes("lightbrand")) {
          await expect(heading).toHaveText("Ege Kıyı Yazlık ve Müstakil Gayrimenkul");
          await expect(page.locator("#portfoy li")).toHaveCount(2);
          await expect(page.locator("#portfoy").getByText("19.800.000 TL")).toBeVisible();
          await expect(page.locator("#portfoy").getByText("Fiyat için sorun")).toHaveCount(1);
        }

        if (token.includes("edgecases")) {
          await expect(page.locator("#portfoy li")).toHaveCount(1);
          await expect(page.getByText("Diğer hizmetler (12)")).toBeVisible();
          await expect(page.getByText("Diğer bölgeler (10)")).toBeVisible();
        }
      }

      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        ),
        `${token} @ ${viewport.width}`
      ).toBe(0);
      expect(errors).toEqual([]);
    }
  });
}
