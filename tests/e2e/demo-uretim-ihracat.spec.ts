import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const manufacturingSamples = [
  "uretim-ihracat-gida-full-0051",
  "uretim-ihracat-metal-20urun-0052",
  "uretim-ihracat-mobilya-minimal-0053",
  "uretim-ihracat-lightbrand-0054",
  "uretim-ihracat-minimal-phone-0055",
];

for (const token of manufacturingSamples) {
  test(`${token} tüm ekranlarda ve iki dilde katalog düzeniyle eksiksiz çalışır`, async ({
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

      // Preview bar preserved unchanged
      await expect(page.getByText(/GrowB Önizleme/i)).toBeVisible();
      await expect(page.getByText(/Kalan süre:/i)).toBeVisible();

      // First view: H1, TR/EN toggle, facts table, and primary CTA visible
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect(heading).toBeInViewport();

      const header = page.locator("header");
      const trBtn = header.getByRole("button", { name: "TR", exact: true });
      const enBtn = header.getByRole("button", { name: "EN", exact: true });
      await expect(trBtn).toBeVisible();
      await expect(enBtn).toBeVisible();
      await expect(enBtn).toBeInViewport();

      // Primary quote button visible on phone without opening any menu
      const primaryQuote =
        viewport.width < 768
          ? page.locator("div.sticky.bottom-0 a").first()
          : page.locator("main section").first().getByRole("link", { name: "Teklif iste" });
      await expect(primaryQuote).toBeVisible();
      await expect(primaryQuote).toBeInViewport();

      // Archivo variable font loaded locally
      await page.evaluate(() => document.fonts.ready);
      const hasArchivo = await page.evaluate(() =>
        Array.from(document.fonts).some(
          (f) => f.family.includes("Archivo") && f.status === "loaded"
        )
      );
      expect(hasArchivo).toBe(true);

      // Zero running animations under reduced motion
      expect(
        await page.locator("main").evaluate((el) => el.getAnimations({ subtree: true }).length)
      ).toBe(0);

      // At most 1 neutral specimen image in main, loaded cleanly
      const imgs = await page.locator("main img").all();
      expect(imgs.length).toBeLessThanOrEqual(1);
      for (const img of imgs) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(
          0
        );
      }

      // Expand any folded product/capability list
      for (const summary of await page.locator("summary").all()) {
        await summary.scrollIntoViewIfNeeded();
        await summary.click();
        await expect(summary.locator("..")).toHaveAttribute("open", "");
      }

      // Verify language switch from footer preserves scroll position and switches UI + URL
      const footerEnBtn = page.locator("footer").getByRole("button", { name: "EN", exact: true });
      await footerEnBtn.scrollIntoViewIfNeeded();
      const scrollBefore = await page.evaluate(() => window.scrollY);
      expect(scrollBefore).toBeGreaterThan(200);
      await footerEnBtn.click();

      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page).toHaveURL(/\?lang=en/);
      const scrollAfter = await page.evaluate(() => window.scrollY);
      expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThanOrEqual(80);
      await expect(page.getByRole("heading", { name: "Product Catalogue" })).toBeVisible();

      if (token.includes("gida-full")) {
        await expect(page.getByText("Germany")).toBeVisible();
        await expect(page.getByText("Körfez Serbest Bölge")).toHaveAttribute("lang", "tr");
        await expect(page.getByText(/\+90 342 360 40 50/).first()).toBeVisible();
        const productLink = page.getByRole("link", {
          name: /Request a quote for Kavrulmuş Antep Fıstığı/i,
        });
        expect(decodeURIComponent((await productLink.getAttribute("href")) ?? "")).toContain(
          "Product: Kavrulmuş Antep Fıstığı"
        );
      }

      if (token.includes("metal-20urun")) {
        await expect(page.getByText("Modüler Makine Ayak ve Tesviye Takımı")).toBeVisible();
        await expect(page.getByText("United States")).toBeVisible();
      }

      if (token.includes("mobilya-minimal")) {
        await expect(page.getByText("Original Turkish text")).toBeVisible();
        await expect(page.locator("#belgeler")).toHaveCount(0);
        await expect(page.locator("#ihracat")).toHaveCount(0);
        const mailCta = page.locator("footer").getByRole("link", { name: /Request via Email/i });
        await expect(mailCta).toHaveAttribute("href", /^mailto:siparis@cinarahsap-ornek\.com\.tr/);
      }

      if (token.includes("minimal-phone")) {
        const phoneCta =
          viewport.width < 768
            ? page.locator("div.sticky.bottom-0 a").first()
            : page.locator("main section").first().getByRole("link", {
                name: "Request a quote",
              });
        await expect(phoneCta).toBeVisible();
        await expect(phoneCta).toHaveAttribute("href", "tel:+903322394210");
      }

      // Switch back to Turkish via footer toggle
      const footerTrBtn = page.locator("footer").getByRole("button", { name: "TR", exact: true });
      await footerTrBtn.click();
      await expect(page.locator("html")).toHaveAttribute("lang", "tr");
      await expect(page.getByRole("heading", { name: "Ürün Kataloğu" })).toBeVisible();

      // Zero horizontal overflow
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

test("?lang=en bağlantısı doğrudan İngilizce katalog olarak açılır", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto("/demo/uretim-ihracat-gida-full-0051?lang=en");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "Product Catalogue" })).toBeVisible();
  await expect(
    page.getByText(
      "Wholesale food processing and export supply of Anatolian nuts, cold-pressed oils, and packed pulses from Gaziantep."
    )
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Request a quote" }).first()).toBeVisible();
});
