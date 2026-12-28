import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const eTicaretSamples = [
  "e-ticaret-full-0031",
  "e-ticaret-partial-price-0032",
  "e-ticaret-categories-only-0033",
  "e-ticaret-lightbrand-0034",
  "e-ticaret-edgecases-0035",
];

for (const token of eTicaretSamples) {
  test(`${token} tüm ekranlarda vitrin etiketi düzeniyle, yerel Bricolage Grotesque ile ve hatasız açılır`, async ({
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

      // Wait for local Bricolage Grotesque variable font to load
      await page.evaluate(() => document.fonts.ready);
      const fontLoaded = await page.evaluate(() =>
        document.fonts.check('700 24px "Bricolage Grotesque Demo"')
      );
      expect(fontLoaded).toBe(true);

      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect(heading).toBeInViewport();
      const computedFont = await heading.evaluate((el) => getComputedStyle(el).fontFamily);
      expect(computedFont).toContain("Bricolage Grotesque Demo");

      // First view: categories wall is visible on screen 1 (including 390px phone) with ZERO hero photos
      const firstSection = page.locator("main section").first();
      await expect(firstSection.locator("img")).toHaveCount(0);
      const firstCategoryItem = page.locator("#kategoriler li").first();
      await expect(firstCategoryItem).toBeVisible();
      await expect(firstCategoryItem).toBeInViewport();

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
      const runningAnimations = await page.locator("main").evaluate((el) =>
        el.getAnimations({ subtree: true }).map((a) => ({
          type: a.constructor.name,
          state: a.playState,
          prop: (a as CSSTransition).transitionProperty,
          name: (a as CSSAnimation).animationName,
        }))
      );
      expect(runningAnimations).toEqual([]);

      // General-material images away from products load cleanly
      const imgs = await page.locator("main img").all();
      expect(imgs.length).toBeGreaterThanOrEqual(1);
      for (const img of imgs) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(
          0
        );
      }

      // First view CTA reachability (sticky mobile dock on phone, hero on desktop)
      await page.evaluate(() => window.scrollTo(0, 0));
      const primaryRegion =
        viewport.width < 768
          ? page.locator("div.sticky.bottom-0")
          : page.locator("main section").first();
      const primaryTel = primaryRegion.locator('a[href^="tel:"]:visible').first();
      await expect(primaryTel).toBeInViewport();

      // Single-line 3-step ordering band is always present
      await expect(page.locator("#siparis ol li")).toHaveCount(3);

      // Shop window truthfulness: no fake basket, payment logos, stars, or scarcity banners
      await expect(page.locator("main")).not.toContainText(
        /sepete ekle|kredi kartı|son 3 ürün|tükeniyor/i
      );

      if (token.includes("categories-only")) {
        await expect(heading).toHaveText("Yalın Kumaş & Tuhafiye");
        await expect(page.locator("#urunler")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
        await expect(page.locator('[aria-label="Teslimat bilgisi"]')).toHaveCount(0);
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(primaryTel).toHaveAttribute("href", "tel:05354203333");
        await expect(page.locator("#kategoriler a").first()).toHaveAttribute(
          "href",
          "tel:05354203333"
        );
      } else {
        const primaryWhatsapp = primaryRegion.locator('a[href^="https://wa.me/"]:visible').first();
        await expect(primaryWhatsapp).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1000));
          await expect(primaryWhatsapp).toBeInViewport();
          await expect(primaryTel).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        // Strict product rule: NEVER put any photo next to products
        await expect(page.locator("#urunler img")).toHaveCount(0);

        if (token.includes("full")) {
          await expect(page.locator('[aria-label="Teslimat bilgisi"]')).toBeVisible();
          await expect(page.locator("#urunler li")).toHaveCount(8);
          await expect(page.locator("#urunler").getByText("195 ₺")).toBeVisible();
          await expect(page.locator("#urunler").getByText("1.150 ₺")).toBeVisible();
          const firstProductWa = page
            .locator("#urunler li")
            .first()
            .locator('a[href^="https://wa.me/"]');
          const waHref = await firstProductWa.getAttribute("href");
          expect(decodeURIComponent(waHref ?? "")).toContain(
            "Soğuk Sıkım Zeytinyağlı Defne Sabunu (120 g)"
          );
        }

        if (token.includes("partial-price")) {
          await expect(page.locator("#urunler li")).toHaveCount(5);
          await expect(page.locator("#urunler").getByText("1.450 ₺")).toBeVisible();
          await expect(page.locator("#urunler").getByText("Fiyat için yazın")).toHaveCount(2);
        }

        if (token.includes("lightbrand")) {
          await expect(page.locator("#urunler li")).toHaveCount(4);
          await expect(page.locator("#urunler").getByText("420 ₺")).toBeVisible();
          await expect(page.locator("#urunler").getByText("Fiyat için yazın")).toHaveCount(1);
        }

        if (token.includes("edgecases")) {
          await expect(page.locator("#urunler li")).toHaveCount(1);
          await expect(page.getByText("Diğer kategoriler (8)")).toBeVisible();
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
