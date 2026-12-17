import { expect } from '@playwright/test';
exports.OrderConfirmationPage= class OrderConfirmationPage{

    constructor(page){
        this.page=page;
        this.orderSuccessMessage =".order-completed .title";
    }

       async verifyOrderSuccessMessage() {
    await expect(this.page.locator(this.orderSuccessMessage)).toContainText('successfully processed');
}
    }


