import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1280", width: 1280, height: 800 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
] as const;

test.describe("GrowB Demo — Tasimacilik Template & Guardrails", () => {
  test("tam veriyle tasimacilik demosu tüm ekran boyutlarında sıfır taşma ve sıfır konsol hatasıyla açılmalı", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedLocalRequests: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && res.url().startsWith("http://localhost:3001")) {
        failedLocalRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const response = await page.goto("/demo/tasimacilik-full-sample-0001", {
        waitUntil: "networkidle",
      });

      expect(response?.status()).toBe(200);
      expect(response?.headers()["x-robots-tag"]).toContain("noindex");

      const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
      expect(robotsMeta).toContain("noindex");

      await expect(page.getByText(/GrowB Önizleme/i)).toBeVisible();
      await expect(page.getByText(/Kalan süre:/i)).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1, name: "Kızılırmak Evden Eve Nakliyat" })
      ).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasHorizontalOverflow, `Horizontal overflow at ${vp.name}px`).toBe(false);

      // Verify all visible local images loaded cleanly
      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedLocalRequests).toEqual([]);
  });

  test("yalnızca zorunlu alanlarla minimal demo eksiksiz görünmeli ve uydurma özellik göstermemeli", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/demo/tasimacilik-minimal-0002", { waitUntil: "networkidle" });

    await expect(page.getByRole("heading", { level: 1, name: "Yalın Nakliyat" })).toBeVisible();
    await expect(page.getByText("Evden Eve Nakliyat")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Sigortalı Taşımacılık" })
    ).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 2, name: "Asansörlü Taşıma" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { level: 2, name: "Profesyonel Paketleme" })
    ).toHaveCount(0);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test("çok uzun işletme adı, 10 hizmet, 16 güzergâh ve açık/koyu marka renkleri taşma yapmamalı", async ({
    page,
  }) => {
    const tokens = [
      "tasimacilik-longname-0003",
      "tasimacilik-lightbrand-0004",
      "tasimacilik-darkbrand-0005",
    ];

    for (const token of tokens) {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 844 });
        const res = await page.goto(`/demo/${token}`, { waitUntil: "networkidle" });
        expect(res?.status()).toBe(200);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(overflow, `${token} overflow at ${width}px`).toBe(false);
      }
    }

    // Long route list expand/collapse works
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/demo/tasimacilik-longname-0003", { waitUntil: "networkidle" });
    const expandBtn = page.getByRole("button", { name: /Tüm güzergâhları göster/i });
    await expect(expandBtn).toBeVisible();
    await expandBtn.click();
    await expect(page.getByText("Kayseri - Kocaeli")).toBeVisible();
  });

  test("klavye erişilebilirliği, azaltılmış hareket (reduced-motion) ve mobil menü çalışmalı", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/demo/tasimacilik-full-sample-0001", { waitUntil: "networkidle" });

    // Keyboard tab switching on Process section
    const tab1 = page.getByRole("tab", { name: /ADIM 01/i });
    await tab1.focus();
    await page.keyboard.press("ArrowRight");
    const tab2 = page.getByRole("tab", { name: /ADIM 02/i });
    await expect(tab2).toHaveAttribute("aria-selected", "true");
    await expect(tab2).toBeFocused();

    // Reduced motion keeps sections immediately visible (opacity === 1)
    const aboutOpacity = await page
      .locator("#hakkimizda")
      .evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(aboutOpacity)).toBe(1);

    // Mobile menu drawer open/close with Escape
    await page.setViewportSize({ width: 390, height: 844 });
    const menuBtn = page.getByRole("button", { name: "Menüyü aç" });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.locator("#demo-mobile-nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#demo-mobile-nav")).toHaveCount(0);
  });

  test("süresi dolan, iptal edilen demo ve yol_yardim şablonu korunmalı", async ({ page }) => {
    await page.goto("/demo/demo-expired-sample-0007", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: /süresi doldu/i })).toBeVisible();

    await page.goto("/demo/demo-revoked-sample-0008", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: /iptal edildi/i })).toBeVisible();

    await page.goto("/demo/yol-yardim-sample-0006", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { level: 1, name: "Kapadokya Oto Kurtarma" })
    ).toBeVisible();
  });
});
