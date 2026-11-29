import { test, expect } from "@playwright/test";

import AuthorizationPage from "../pages/authorization.test";
import AddProductPage from "../pages/addProduct.test";
import GoToOrderPage from "../pages/goToOrder.test";
import OrderPage from "../pages/orders.test";
import BadPromoPage from "../pages/checkBadPromo.test";

test.beforeEach("Authenticate with a dedicated sandbox account", async ({ page }) => {
    const baseUrl = process.env.WASABI_BASE_URL;
    const phone = process.env.WASABI_TEST_PHONE;
    const pin = process.env.WASABI_TEST_PIN;
    const orderFlowAllowed = process.env.WASABI_ALLOW_ORDER_FLOW === "true";

    if (!baseUrl || !phone || !pin || !orderFlowAllowed) {
        test.skip(
            true,
            "Set WASABI_BASE_URL, WASABI_TEST_PHONE, WASABI_TEST_PIN and WASABI_ALLOW_ORDER_FLOW=true for an authorized sandbox."
        );
        return;
    }

    const auth = new AuthorizationPage(page);
    await page.goto(baseUrl);
    await auth.enterTel(phone);
    await auth.enterPin(pin);

    await page.locator('[data-test-id="header-profile-btn"]').click();
    await expect(page.locator(".cabinet__user-name")).toBeVisible();
});

test("Select cash payment and validate an invalid promo code", async ({ page }) => {
    const addProduct = new AddProductPage(page);
    const goToOrder = new GoToOrderPage(page);
    const order = new OrderPage(page);
    const badPromo = new BadPromoPage(page);

    await page.goto("/");
    await addProduct.addProduct();
    await goToOrder.goToOrder();
    await order.orderCash();
    await badPromo.checkBadPromo();
});

test("Select card payment and validate an invalid promo code", async ({ page }) => {
    const addProduct = new AddProductPage(page);
    const goToOrder = new GoToOrderPage(page);
    const order = new OrderPage(page);
    const badPromo = new BadPromoPage(page);

    await page.goto("/");
    await addProduct.addProduct();
    await goToOrder.goToOrder();
    await order.orderCard();
    await badPromo.checkBadPromo();
});
