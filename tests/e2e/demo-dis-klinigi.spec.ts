import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const dentalSamples = [
  "dis-klinigi-full-0022",
  "dis-klinigi-minimal-0023",
  "dis-klinigi-edgecases-0024",
  "dis-klinigi-lightbrand-0025",
];

for (const token of dentalSamples) {
  test(`${token} tüm ekranlarda aydınlık, erişilebilir ve gerçek verilerle açılır`, async ({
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

      // Required sections: treatments, first examination + calm reassurance, sudden toothache, location
      await expect(
        page.getByRole("heading", { name: /İlk muayene genel olarak nasıl ilerler/i })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: /Diş hekimi randevusundan çekiniyor musunuz/i })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: /Randevuya kadar neler yapabilirsiniz/i })
      ).toBeVisible();
      await expect(page.getByRole("heading", { name: /Kliniğe nasıl ulaşırsınız/i })).toBeVisible();

      // Health sensitivity: never promise painlessness or invent "uzman"
      await expect(page.locator("main")).not.toContainText(/ağrısız|acısız|uzman/i);

      // Zero duplicate treatment descriptions
      const descriptions = await page.locator("#tedaviler li p").allTextContents();
      const normalizedDescriptions = descriptions.map((d) => d.trim()).filter(Boolean);
      expect(new Set(normalizedDescriptions).size).toBe(normalizedDescriptions.length);

      if (token.includes("minimal")) {
        await expect(heading).toHaveText("Mavi İnci Diş Muayenehanesi");
        await expect(
          page.locator("#tedaviler").getByText("Diş Muayenesi ve Çürük Tedavisi")
        ).toBeVisible();
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(primaryTel).toHaveAttribute("href", "tel:05344204280");
        await expect(page.locator("#ekip")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
      } else {
        await expect(primaryWhatsapp).toBeInViewport();

        // Mobile thumb-reach sticky dock stays visible while scrolling down
        if (viewport.width < 768) {
          await page.evaluate(() => window.scrollTo(0, 1100));
          await expect(primaryWhatsapp).toBeInViewport();
          await expect(primaryTel).toBeInViewport();
          await page.evaluate(() => window.scrollTo(0, 0));
        }

        if (token.includes("full")) {
          await expect(heading).toHaveText("Berrak Ağız ve Diş Sağlığı Kliniği");
          await expect(
            page.locator("#tedaviler").getByRole("navigation", { name: "Tedavi grupları" })
          ).toBeVisible();
          await expect(page.getByText("Dt. Ece Karahan")).toBeVisible();
          await expect(page.getByText("Sude Demir")).toBeVisible();
          await expect(primaryWhatsapp).toHaveAttribute(
            "href",
            /^https:\/\/wa\.me\/905523405050\?text=/
          );
        }

        if (token.includes("edgecases")) {
          await expect(
            page.locator("#tedaviler").getByRole("navigation", { name: "Tedavi grupları" })
          ).toBeVisible();
          await expect(page.getByText("Fissür Örtücü ve Yer Tutucu")).toBeVisible();
          await expect(page.getByText("Deniz Koç")).toBeVisible();
        }

        if (token.includes("lightbrand")) {
          await expect(heading).toHaveText("Güneş Gülüş Diş Kliniği");
          await expect(page.getByText("Dt. İpek Şahin")).toBeVisible();
          await expect(page.locator("#tedaviler").getByText("Porselen Lamina")).toBeVisible();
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
