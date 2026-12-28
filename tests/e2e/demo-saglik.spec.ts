import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const healthcareSamples = [
  "saglik-full-sample-0012",
  "saglik-minimal-0013",
  "saglik-lightbrand-0014",
  "saglik-edgecases-0015",
];

for (const token of healthcareSamples) {
  test(`${token} tüm ekranlarda sakin, erişilebilir ve gerçek verilerle açılır`, async ({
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

      // First view: primary CTA + call button reachable immediately (hero on >=768px, sticky dock on <768px)
      await page.evaluate(() => window.scrollTo(0, 0));
      const primaryRegion =
        viewport.width < 768
          ? page.locator("div.sticky.bottom-0")
          : page.locator("main section").first();
      const primaryTel = primaryRegion.locator('a[href^="tel:"]:visible').first();
      await expect(primaryTel).toBeInViewport();

      const primaryWhatsapp = primaryRegion.locator('a[href^="https://wa.me/"]:visible').first();

      await expect(page.getByRole("heading", { name: /İlk ziyaret nasıl ilerler/i })).toBeVisible();
      await expect(page.getByRole("heading", { name: /Bize nasıl ulaşırsınız/i })).toBeVisible();

      if (token.includes("minimal")) {
        await expect(heading).toHaveText("Defne Beslenme Danışmanlığı");
        await expect(page.getByText("Bireysel Beslenme Danışmanlığı").first()).toBeVisible();
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(primaryTel).toHaveAttribute("href", "tel:05334204218");
        await expect(page.locator("#ekip")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
        // No invented titles like doktor or uzman
        await expect(page.locator("main")).not.toContainText(/doktor|uzman/i);
      } else {
        await expect(primaryWhatsapp).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling down
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1100));
          await expect(primaryWhatsapp).toBeInViewport();
          await expect(primaryTel).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        // Expand any disclosure (e.g. 20 services)
        for (const summary of await page.locator("summary").all()) {
          await summary.focus();
          await page.keyboard.press("Enter");
          await expect(summary.locator("..")).toHaveAttribute("open", "");
        }

        if (token.includes("full-sample")) {
          await expect(heading).toHaveText("Kapadokya Fizyoterapi ve Hareket Merkezi");
          await expect(page.getByText("İrem Karaca")).toBeVisible();
          await expect(page.getByText("Selin Yılmaz")).toBeVisible();
          await expect(primaryWhatsapp).toHaveAttribute(
            "href",
            /^https:\/\/wa\.me\/905513105050\?text=/
          );
          await expect(page.locator("main")).not.toContainText(/doktor|uzman/i);
        }

        if (token.includes("lightbrand")) {
          await expect(heading).toHaveText("Sakin Adım Psikolojik Danışmanlık");
          await expect(page.getByText("Elif Demir")).toBeVisible();
          await expect(page.getByText("Klinik Psikolog")).toBeVisible();
          await expect(page.getByText("Caner Özkan")).toBeVisible();
        }

        if (token.includes("edgecases")) {
          await expect(page.getByText("Genel Kontrol ve Raporlama")).toBeVisible();
          await expect(page.getByText("Okan Tunç")).toBeVisible();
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

test("şablonu henüz olmayan geçerli sektör (uretim_ihracat) not found ekranı gösterir", async ({
  page,
}) => {
  await page.goto("/demo/uretim-ihracat-unimplemented-0016");
  await expect(page.getByText(/404 \/\/ SAYFA BULUNAMADI/i)).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: /Yolunuz Kaybolmuş Olabilir/i })
  ).toBeVisible();
  await expect(page.getByText("Örnek Endüstriyel Üretim A.Ş.")).toHaveCount(0);
});
