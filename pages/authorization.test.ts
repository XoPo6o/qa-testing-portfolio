import { Page } from "@playwright/test";

export default class AuthorizationPage {
    constructor(public page: Page) {}

    async enterTel(phone: string): Promise<void> {
        await this.page.locator('[data-test-id="cookies-button"]').click();
        await this.page.locator('[data-test-id="header-profile-btn"]').click();
        await this.page.locator('[data-test-id="input-auth-phone"]').fill(phone);
        await this.page.locator('[data-test-id="auth-submit-btn"]').click();
    }

    async enterPin(pin: string): Promise<void> {
        await this.page.locator('[data-test-id="input-auth-code"]').fill(pin);
        await this.page.locator('[data-test-id="auth-submit-btn"]').click();
        await this.page.locator('[data-test-id="header-profile-btn"]').click();
        await this.page.locator('[data-test-id="header-logo"]').click();
    }
}
