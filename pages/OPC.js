exports.OPC= class OPC{

    constructor(page){
        
        this.page=page;
        this.billingAddressDropdown = "#billing-address-select option"
        this.firstName = "#BillingNewAddress_FirstName";
        this.lastName = "#BillingNewAddress_LastName";
        this.email = "#BillingNewAddress_Email";
        this.company = "#BillingNewAddress_Company";
        this.country = "#BillingNewAddress_CountryId";
        this.stateProvince = "#BillingNewAddress_StateProvinceId";
        this.city = "#BillingNewAddress_City";
        this.address1 = "#BillingNewAddress_Address1";
        this.address2 = "#BillingNewAddress_Address2";
        this.zipPostalCode = "#BillingNewAddress_ZipPostalCode";
        this.phoneNumber = "#BillingNewAddress_PhoneNumber";
        this.faxNumber = "#BillingNewAddress_FaxNumber";
        this.billingContinueBtn = "#billing-buttons-container input.button-1";
        this.shippingAddressContinueBtn ="#shipping-buttons-container input.button-1";
        this.shippingMethodContinueBtn ="#shipping-method-buttons-container input.button-1";
        this.paymentMethodContinueBtn ="#payment-method-buttons-container input.button-1";
        this.paymentInfoContinueBtn ='#payment-info-buttons-container input.button-1'
        this.confirmOrderBtn ="#confirm-order-buttons-container input.button-1";
        
    }

    async opc_checkout_billing_saved()
    {
        await this.page.locator(this.billingContinueBtn).click(); 
        await this.page.waitForSelector(this.shippingAddressContinueBtn);
        await this.page.locator(this.shippingAddressContinueBtn).click();
        await this.page.waitForSelector(this.shippingMethodContinueBtn);
        await this.page.locator(this.shippingMethodContinueBtn).click();
        await this.page.waitForSelector(this.paymentMethodContinueBtn);
        await this.page.locator(this.paymentMethodContinueBtn).click();
        await this.page.waitForSelector(this.paymentInfoContinueBtn);
        await this.page.locator(this.paymentInfoContinueBtn).click();
        await this.page.waitForSelector(this.confirmOrderBtn);
        await this.page.locator(this.confirmOrderBtn).click();

        
    }
    
    async opc_checkout_billing(fname, lname, email, company, country, stateProvince, city, address1, address2, zipPostalCode, phoneNumber, faxNumber)
    {
       
    
    await this.page.locator(this.firstName).fill(fname);
    await this.page.locator(this.lastName).fill(lname);
    await this.page.locator(this.email).fill(email);
    await this.page.locator(this.company).fill(company);
    await this.page.locator(this.country).selectOption({ label: country });
    await this.page.locator(this.stateProvince).selectOption({ label: stateProvince });
    await this.page.locator(this.city).fill(city);
    await this.page.locator(this.address1).fill(address1);
    await this.page.locator(this.address2).fill(address2);
    await this.page.locator(this.zipPostalCode).fill(zipPostalCode);
    await this.page.locator(this.phoneNumber).fill(phoneNumber);
    await this.page.locator(this.faxNumber).fill(faxNumber);
    await this.page.locator(this.billingContinueBtn).click(); 
    await this.page.waitForSelector(this.shippingAddressContinueBtn);
    await this.page.locator(this.shippingAddressContinueBtn).click();
    await this.page.waitForSelector(this.shippingMethodContinueBtn);
    await this.page.locator(this.shippingMethodContinueBtn).click();
    await this.page.waitForSelector(this.paymentMethodContinueBtn);
    await this.page.locator(this.paymentMethodContinueBtn).click();
    await this.page.waitForSelector(this.paymentInfoContinueBtn);
    await this.page.locator(this.paymentInfoContinueBtn).click();
    await this.page.waitForSelector(this.confirmOrderBtn);
    await this.page.locator(this.confirmOrderBtn).click();
    }
}




