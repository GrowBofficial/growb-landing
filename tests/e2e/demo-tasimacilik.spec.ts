import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const samples = [
  "tasimacilik-full-sample-0001",
  "tasimacilik-minimal-0002",
  "tasimacilik-longname-0003",
  "tasimacilik-lightbrand-0004",
  "tasimacilik-darkbrand-0005",
  "yol-yardim-sample-0006",
  "demo-expired-sample-0007",
  "demo-revoked-sample-0008",
];

for (const token of samples) {
  test(`${token} tüm ekranlarda erişilebilir ve hatasız açılır`, async ({ page, baseURL }) => {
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

      await page.keyboard.press("Tab");
      await expect(page.getByText("Ana İçeriğe Atla")).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await expect(page.locator("a:focus, summary:focus")).toHaveCount(1);

      if (token.startsWith("demo-")) {
        await expect(heading).toHaveText(
          token.includes("revoked") ? /iptal edildi/ : /süresi doldu/
        );
      } else {
        await expect(page.getByText(/GrowB Önizleme/i)).toBeVisible();
        await expect(page.getByText(/Kalan süre:/i)).toBeVisible();
        if (token.startsWith("yol-")) {
          await expect(heading).toHaveText("Kapadokya Oto Kurtarma");
        } else {
          await expect(heading).toHaveAccessibleName("Nereden nereye taşınıyorsunuz?");
          expect(
            await page.locator("main").evaluate((el) => el.getAnimations({ subtree: true }).length)
          ).toBe(0);
          const imgs = await page.locator("main img").all();
          expect(imgs.length).toBeGreaterThanOrEqual(2);
          for (const img of imgs) {
            await img.scrollIntoViewIfNeeded();
            await expect(img).toHaveJSProperty("complete", true);
            expect(
              await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)
            ).toBeGreaterThan(0);
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          const call = page.locator('a[href^="tel:"]:visible').first();
          await expect(call).toBeInViewport();
          const whatsapp = page.getByRole("link", { name: /WhatsApp/ });
          await expect(page.getByRole("heading", { name: /Taşınma nasıl ilerler/i })).toBeVisible();
          await expect(
            page.getByRole("heading", { name: /Taşınma planınızı birlikte/i })
          ).toBeVisible();
          if (token.includes("minimal")) {
            await expect(page.getByText("Yalın Nakliyat", { exact: true }).first()).toBeVisible();
            await expect(page.getByText("Evden Eve Nakliyat")).toBeVisible();
            await expect(
              page.getByText("Konya içi düzenli ev ve iş yeri taşımacılığı.")
            ).toBeVisible();
            await expect(
              page.getByRole("heading", { name: /Aramadan önce aklınızda olsun/i })
            ).toBeVisible();
            await expect(page.getByText(/sigorta|asansör|paketleme|teslimat/i)).toHaveCount(0);
            await expect(whatsapp).toHaveCount(0);
            await expect(call).toHaveAttribute("href", "tel:05325004242");
          } else {
            await expect(whatsapp.first()).toBeInViewport();
            await expect(page.getByRole("heading", { name: "Bizi tanıyın" })).toBeVisible();
            await expect(page.getByRole("heading", { name: "Araçlarımız" })).toBeVisible();
            for (const summary of await page.locator("summary").all()) {
              await summary.focus();
              await page.keyboard.press("Enter");
              await expect(summary.locator("..")).toHaveAttribute("open", "");
            }
            if (token.includes("longname"))
              await expect(page.getByText("Kayseri - Kocaeli")).toBeVisible();
            if (token.includes("full")) {
              await expect(
                page.getByText("Kızılırmak Evden Eve Nakliyat", { exact: true }).first()
              ).toBeVisible();
              await expect(page.getByText("Planlı Teslimat Takibi")).toBeVisible();
              await expect(whatsapp.first()).toHaveAttribute(
                "href",
                /^https:\/\/wa.me\/905424805050\?text=/
              );
            }
            if (viewport.width < 768) await expect(call).toBeInViewport();
          }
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
