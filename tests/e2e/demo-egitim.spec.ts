import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const egitimSamples = [
  "egitim-dil-okulu-0041",
  "egitim-muzik-minimal-0042",
  "egitim-dershane-20-kurs-0043",
  "egitim-acik-renk-0044",
  "egitim-surucu-kursu-0045",
];

for (const token of egitimSamples) {
  test(`${token} ders programı panosu tüm ekranlarda Lexend, gerçek veriler ve sıfır taşma ile açılır`, async ({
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

      // Wait for fonts and verify Lexend loaded locally
      await page.evaluate(() => document.fonts.ready);
      const lexendLoaded = await page.evaluate(() =>
        Array.from(document.fonts).some(
          (f) => f.family.replace(/["']/g, "") === "Lexend" && f.status === "loaded"
        )
      );
      expect(lexendLoaded, `Lexend font should load for ${token}`).toBe(true);

      // First view: big question + first course visible without scrolling (even on 390px phone!)
      const heading = page.getByRole("heading", { level: 1, name: "Ne öğrenmek istiyorsunuz?" });
      await expect(heading).toBeVisible();
      await expect(heading).toBeInViewport();

      const firstCourseLink = page.locator('#programlar [data-course-block="true"]').first();
      await expect(firstCourseLink).toBeVisible();
      await expect(firstCourseLink).toBeInViewport();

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

      // Strict truth rule: never invent "ücretsiz", exam guarantees, or fake ratings
      await expect(page.locator("main")).not.toContainText(
        /ücretsiz|garantili|derece garantisi|yüzde 100/i
      );

      // Mobile thumb-reach sticky dock stays visible while scrolling
      if (viewport.width < 768) {
        await page.evaluate(() => window.scrollTo(0, 900));
        const mobileDock = page.locator("div.sticky.bottom-0");
        await expect(mobileDock.locator('a[href^="tel:"]:visible').first()).toBeInViewport();
        await page.evaluate(() => window.scrollTo(0, 0));
      }

      if (token.includes("dil-okulu")) {
        await expect(
          page.locator("header").getByText("Kuzey Işığı Yabancı Dil Okulu")
        ).toBeVisible();
        await expect(page.locator("header").getByText("Çankaya, Ankara")).toBeVisible();
        await expect(page.locator("#programlar li")).toHaveCount(6);
        await expect(page.locator("#deneme-dersi")).toBeVisible();
        await expect(page.locator("#egitmenler li")).toHaveCount(4);

        const courseHref = await page
          .locator("#programlar a", { hasText: "Almanca Konuşma Programı" })
          .getAttribute("href");
        expect(decodeURIComponent(courseHref ?? "")).toContain("Almanca Konuşma Programı");
      }

      if (token.includes("muzik-minimal")) {
        await expect(page.locator("header").getByText("Nota Müzik Atölyesi")).toBeVisible();
        await expect(page.locator("#kimler-icin")).toHaveCount(0);
        await expect(page.locator("#egitmenler")).toHaveCount(0);
        await expect(page.locator("#hakkimizda")).toHaveCount(0);
        await expect(page.locator("#deneme-dersi")).toBeVisible();
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
        await expect(firstCourseLink).toHaveAttribute("href", "tel:05352222642");
      }

      if (token.includes("dershane-20-kurs")) {
        await expect(page.locator("#programlar li")).toHaveCount(20);
        await expect(page.locator("#egitmenler li")).toHaveCount(8);
        await expect(page.locator("#deneme-dersi")).toHaveCount(0);
        await expect(page.getByText("Deneme dersi iste")).toHaveCount(0);
      }

      if (token.includes("acik-renk")) {
        await expect(
          page.locator("header").getByText("Güneş Sanat ve Ritim Atölyesi")
        ).toBeVisible();
        await expect(page.locator("#programlar li")).toHaveCount(3);
        await expect(page.locator("#deneme-dersi")).toBeVisible();
        await expect(page.locator("#egitmenler li")).toHaveCount(2);
      }

      if (token.includes("surucu-kursu")) {
        await expect(page.locator("#programlar li")).toHaveCount(4);
        await expect(page.locator("#deneme-dersi")).toHaveCount(0);
        await expect(page.locator("#kimler-icin").getByText("Ders düzeni")).toBeVisible();
        await expect(page.locator("#egitmenler li")).toHaveCount(1);
        await expect(
          page.locator('a[href^="https://wa.me/"]').filter({ hasNotText: "Bu siteyi yayına al" })
        ).toHaveCount(0);
      }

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
