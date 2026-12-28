import { test, expect } from "@playwright/test";

const CREATOR_WA = "905550001122";
const CREATOR_TEL = "tel:+905550001122";
const GROWB_WA = "905414842426";
const CALL_LABEL = "Siteyi hazırlayanı ara";

const viewports = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

const templateCases = [
  {
    name: "yol_yardim",
    withContact: "yol-yardim-contact-0061",
    withoutContact: "yol-yardim-sample-0006",
    businessNameWithContact: "Kapadokya Oto Kurtarma",
    businessNameWithoutContact: "Kapadokya Oto Kurtarma",
    businessTelHref: "tel:05321112233",
    businessWaPrefix: "https://wa.me/905321112233",
  },
  {
    name: "e_ticaret",
    withContact: "e-ticaret-contact-0062",
    withoutContact: "e-ticaret-full-0031",
    businessNameWithContact: "Çelik & Yılmaz \"Özel\" 'Şifa' Mağazası",
    businessNameWithoutContact: "Güz İzi Doğal Bakım & Sabun Atölyesi",
    businessTelHref: "tel:05423503131",
    businessWaPrefix: "https://wa.me/905423503131",
  },
  {
    name: "egitim",
    withContact: "egitim-contact-0063",
    withoutContact: "egitim-dil-okulu-0041",
    businessNameWithContact: "Kuzey Işığı Yabancı Dil Okulu",
    businessNameWithoutContact: "Kuzey Işığı Yabancı Dil Okulu",
    businessTelHref: "tel:05324100641",
    businessWaPrefix: "https://wa.me/905324100641",
  },
];

for (const tc of templateCases) {
  test(`${tc.name} önizleme çubuğu contact var/yok iken 360/390/1440 px tek satırda ve doğru linklerle çalışır`, async ({
    page,
  }) => {
    const consoleMessages: string[] = [];
    page.on("console", (msg) => consoleMessages.push(msg.text()));

    for (const hasContact of [true, false]) {
      const token = hasContact ? tc.withContact : tc.withoutContact;
      const expectedBusinessName = hasContact
        ? tc.businessNameWithContact
        : tc.businessNameWithoutContact;

      for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        const response = await page.goto(`/demo/${token}`);
        expect(response?.status()).toBe(200);

        const bar = page.getByRole("complementary", { name: "Demo önizleme bilgi çubuğu" });
        await expect(bar).toBeVisible();

        const publishBtn = bar.getByRole("link", { name: /Bu siteyi yayına al/ });
        await expect(publishBtn).toBeVisible();

        const publishHref = (await publishBtn.getAttribute("href")) ?? "";
        const expectedWa = hasContact ? CREATOR_WA : GROWB_WA;
        expect(publishHref).toMatch(new RegExp(`^https://wa\\.me/${expectedWa}\\?text=`));
        expect(new URL(publishHref).searchParams.get("text")).toBe(
          `Merhaba, ${expectedBusinessName} için hazırladığınız siteyi yayına almak istiyorum.`
        );

        const countdown = bar.locator("strong").first();
        await expect(countdown).toBeVisible();

        const barBox = await bar.boundingBox();
        const countdownBox = await countdown.boundingBox();
        const publishBox = await publishBtn.boundingBox();
        expect(barBox).not.toBeNull();
        expect(countdownBox).not.toBeNull();
        expect(publishBox).not.toBeNull();

        // Single tidy horizontal line on 360, 390, and 1440 px
        expect(barBox!.height, `${token} @ ${viewport.width}`).toBeLessThanOrEqual(56);
        const countdownMidY = countdownBox!.y + countdownBox!.height / 2;
        const publishMidY = publishBox!.y + publishBox!.height / 2;
        expect(
          Math.abs(countdownMidY - publishMidY),
          `${token} @ ${viewport.width}`
        ).toBeLessThanOrEqual(6);

        const barCallBtn = bar.getByRole("link", { name: CALL_LABEL });
        if (hasContact) {
          await expect(barCallBtn).toBeVisible();
          await expect(barCallBtn).toHaveAttribute("href", CREATOR_TEL);
          const callBox = await barCallBtn.boundingBox();
          expect(callBox).not.toBeNull();
          const callMidY = callBox!.y + callBox!.height / 2;
          expect(Math.abs(callMidY - publishMidY)).toBeLessThanOrEqual(6);
        } else {
          await expect(barCallBtn).toHaveCount(0);
          await expect(bar.locator('a[href^="tel:"]')).toHaveCount(0);
        }

        // Demo business's own phone & WhatsApp buttons stay untouched
        const mainTel = page.locator(`main a[href="${tc.businessTelHref}"]`);
        expect(await mainTel.count()).toBeGreaterThan(0);
        const mainWa = page.locator(`main a[href^="${tc.businessWaPrefix}"]`);
        expect(await mainWa.count()).toBeGreaterThan(0);

        // Creator number never appears as visible text or in head metadata
        const bodyText = await page.evaluate(() => document.body.innerText);
        expect(bodyText).not.toContain("5550001122");
        expect(bodyText).not.toContain("555 000 11 22");
        const headHtml = await page.evaluate(() => document.head.innerHTML);
        expect(headHtml).not.toContain("5550001122");

        // Zero horizontal overflow
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth
          ),
          `${token} @ ${viewport.width}`
        ).toBe(0);
      }
    }

    expect(consoleMessages.join("\n")).not.toContain("5550001122");
  });
}

test("geçersiz contact ve süresi dolmuş / iptal edilmiş demo sayfaları güvenli çalışır", async ({
  page,
}) => {
  // Invalid contact on 200 never shows error page and falls back to GrowB
  await page.setViewportSize({ width: 360, height: 800 });
  const badRes = await page.goto("/demo/yol-yardim-bad-contact-0064");
  expect(badRes?.status()).toBe(200);
  const bar = page.getByRole("complementary", { name: "Demo önizleme bilgi çubuğu" });
  await expect(bar.getByRole("link", { name: /Bu siteyi yayına al/ })).toHaveAttribute(
    "href",
    new RegExp(`^https://wa\\.me/${GROWB_WA}\\?text=`)
  );
  await expect(bar.locator('a[href^="tel:"]')).toHaveCount(0);

  // Expired with contact
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/demo/demo-expired-contact-0065");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/süresi doldu/i);
    const waLink = page.getByRole("link", { name: /Yeni Önizleme Talep Et/ });
    const href = (await waLink.getAttribute("href")) ?? "";
    expect(href).toMatch(new RegExp(`^https://wa\\.me/${CREATOR_WA}\\?text=`));
    const msg = new URL(href).searchParams.get("text") ?? "";
    expect(msg.length).toBeGreaterThan(10);
    expect(msg).not.toContain("Kapadokya");

    const callLink = page.getByRole("link", { name: CALL_LABEL });
    await expect(callLink).toBeVisible();
    await expect(callLink).toHaveAttribute("href", CREATOR_TEL);

    const bodyText = await page.evaluate(() => document.body.innerText);
    expect(bodyText).not.toContain("5550001122");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
    ).toBe(0);
  }

  // Revoked with contact
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo/demo-revoked-contact-0066");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/iptal edildi/i);
  await expect(page.getByRole("link", { name: /Yeni Önizleme Talep Et/ })).toHaveAttribute(
    "href",
    new RegExp(`^https://wa\\.me/${CREATOR_WA}\\?text=`)
  );
  await expect(page.getByRole("link", { name: CALL_LABEL })).toHaveAttribute("href", CREATOR_TEL);

  // Expired with invalid contact falls back to GrowB without tel button
  await page.goto("/demo/demo-expired-bad-contact-0067");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/süresi doldu/i);
  await expect(page.getByRole("link", { name: /Yeni Önizleme Talep Et/ })).toHaveAttribute(
    "href",
    new RegExp(`^https://wa\\.me/${GROWB_WA}\\?text=`)
  );
  await expect(page.getByRole("link", { name: CALL_LABEL })).toHaveCount(0);
});
