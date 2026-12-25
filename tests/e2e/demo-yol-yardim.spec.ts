import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const roadsideSamples = [
  "yol-yardim-sample-0006",
  "yol-yardim-minimal-0009",
  "yol-yardim-longname-0010",
  "yol-yardim-lightbrand-0011",
];

for (const token of roadsideSamples) {
  test(`${token} tüm ekranlarda hızlı, erişilebilir ve doğru verilerle açılır`, async ({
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

      // All images are local and loaded
      const imgs = await page.locator("main img").all();
      expect(imgs.length).toBeGreaterThanOrEqual(2);
      for (const img of imgs) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(
          0
        );
      }

      // First screen: Call button visible immediately, plus WhatsApp when configured
      await page.evaluate(() => window.scrollTo(0, 0));
      const call = page.locator('a[href^="tel:"]:visible').first();
      await expect(call).toBeInViewport();

      const whatsapp = page.getByRole("link", { name: /WhatsApp/i });
      const visibleWhatsapp = page.locator('a[href^="https://wa.me/"]:visible').filter({
        hasNotText: "Bu siteyi yayına al",
      });
      await expect(
        page.getByRole("heading", { name: /Aradıktan sonra nasıl ilerler/i })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: /Yardım beklerken güvende kalın/i })
      ).toBeVisible();

      if (token.includes("minimal")) {
        await expect(heading).toHaveText("Yalın Oto Çekici");
        await expect(page.getByText(/7\/24|24 Saat/i)).toHaveCount(0);
        await expect(page.getByText(/Ortalama .* dk|dakika/i)).toHaveCount(0);
        await expect(whatsapp).toHaveCount(0);
        await expect(call).toHaveAttribute("href", "tel:05354204242");
      } else {
        await expect(visibleWhatsapp.first()).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling down
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1100));
          await expect(call).toBeInViewport();
          await expect(visibleWhatsapp.first()).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        // Expand any coverage disclosure (e.g. 12 or 20 coverage areas)
        for (const summary of await page.locator("summary").all()) {
          await summary.focus();
          await page.keyboard.press("Enter");
          await expect(summary.locator("..")).toHaveAttribute("open", "");
        }

        if (token.includes("longname")) {
          await expect(page.getByText("Bursa - İzmir Otoyolu")).toBeVisible();
        }
        if (token.includes("sample-0006")) {
          await expect(heading).toHaveText("Kapadokya Oto Kurtarma");
          await expect(page.getByText("7/24 Açık")).toBeVisible();
          await expect(page.getByText(/Ortalama 18 dk varış/i)).toBeVisible();
          await expect(visibleWhatsapp.first()).toHaveAttribute(
            "href",
            /^https:\/\/wa\.me\/905321112233\?text=/
          );
        }
        if (token.includes("lightbrand")) {
          await expect(heading).toHaveText("Güneş Oto Lastik & Yol Yardım");
          await expect(page.getByText("Mobil Lastik Değişimi")).toBeVisible();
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
