import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const yapiSamples = [
  "yapi-su-yalitimi-0017",
  "yapi-makine-kiralama-0018",
  "yapi-hafriyat-minimal-0019",
  "yapi-lightbrand-0020",
  "yapi-edgecases-0021",
];

for (const token of yapiSamples) {
  test(`${token} tüm ekranlarda güçlü, okunaklı ve yalnızca gerçek verilerle açılır`, async ({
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

      // First view: call CTA reachable immediately (hero on >=768px, sticky dock on <768px)
      await page.evaluate(() => window.scrollTo(0, 0));
      const primaryRegion =
        viewport.width < 768
          ? page.locator("div.sticky.bottom-0")
          : page.locator("main section").first();
      const primaryTel = primaryRegion.locator('a[href^="tel:"]:visible').first();
      await expect(primaryTel).toBeInViewport();

      const primaryWhatsapp = primaryRegion.locator('a[href^="https://wa.me/"]:visible').first();

      await expect(page.getByRole("heading", { name: /Nerelerde çalışıyoruz/i })).toBeVisible();
      await expect(page.getByRole("heading", { name: /İş nasıl ilerler/i })).toBeVisible();

      if (token.includes("hafriyat-minimal")) {
        await expect(heading).toHaveText("Yalın Hafriyat");
        await expect(
          page.locator("#hizmetler").getByText("Temel Kazısı ve Hafriyat")
        ).toBeVisible();
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(primaryTel).toHaveAttribute("href", "tel:05354204270");
        await expect(page.locator("#makineler")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
        await expect(page.locator("main")).not.toContainText(/ücretsiz/i);
      } else {
        await expect(primaryWhatsapp).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling down
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1100));
          await expect(primaryTel).toBeInViewport();
          await expect(primaryWhatsapp).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        // Expand any disclosures (20 services, 20 machines, 20 areas)
        for (const summary of await page.locator("summary").all()) {
          await summary.focus();
          await page.keyboard.press("Enter");
          await expect(summary.locator("..")).toHaveAttribute("open", "");
        }

        // Verify zero duplicate service descriptions in the rendered services section
        const descriptions = await page.locator("#hizmetler li p").allTextContents();
        const normalizedDescriptions = descriptions.map((d) => d.trim()).filter(Boolean);
        expect(new Set(normalizedDescriptions).size).toBe(normalizedDescriptions.length);

        if (token.includes("su-yalitimi")) {
          await expect(heading).toHaveText("Anadolu İzolasyon ve Su Yalıtımı");
          await expect(page.getByText("Ücretsiz Keşif").first()).toBeVisible();
          await expect(page.locator("#makineler")).toHaveCount(0);
          await expect(primaryTel).toHaveAttribute("href", "tel:05325105018");
          await expect(primaryWhatsapp).toHaveAttribute(
            "href",
            /^https:\/\/wa\.me\/905325105018\?text=/
          );
        }

        if (token.includes("makine-kiralama")) {
          await expect(heading).toHaveText("Kapadokya İş Makinesi Kiralama");
          await expect(page.getByText("Ücretsiz Keşif").first()).toBeVisible();
          await expect(page.locator("#makineler")).toHaveCount(1);
          await expect(page.getByText("22 Ton Paletli Ekskavatör")).toBeVisible();
        }

        if (token.includes("lightbrand")) {
          await expect(heading).toHaveText("Güneş Yapı ve Saha Uygulamaları");
          await expect(page.getByText("Ücretsiz Keşif").first()).toBeVisible();
          await expect(page.getByText("3.5 Ton Mini Ekskavatör")).toBeVisible();
        }

        if (token.includes("edgecases")) {
          await expect(page.locator("main")).not.toContainText(/ücretsiz/i);
          await expect(page.getByText("İstinat Duvarı Zemin Hazırlığı")).toBeVisible();
          await expect(page.getByText("Plaka Kompaktör")).toBeVisible();
          await expect(page.getByText("Anadolu OSB")).toBeVisible();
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
