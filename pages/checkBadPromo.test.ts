import { expect, Page } from "@playwright/test";

export default class BadPromoPage {
    constructor(public page: Page) {}

    async checkBadPromo() {
        await this.page.locator('[data-test-id="promo-input"]').fill("InvalidPromoCode-123");
        await this.page.locator('[data-test-id="promo-submit-btn"]').click();

        await expect(
            this.page.getByText("Проверьте правильность ввода, сейчас промокод прописан на латинице и кириллице").first()
        ).toBeVisible();

        await expect(
            this.page.getByText("Данного промокода не существует").first()
        ).toBeVisible();

        await this.page.locator('[data-test-id="promo-cancel-btn"]').click();
    }
}
