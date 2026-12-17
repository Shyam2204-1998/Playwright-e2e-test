exports.SearchPage= class SearchPage{

    constructor(page){
        this.page=page;
        this.product='.product-title a '
    }

    async openProduct(productName)
    {
        const products=await this.page.$$(this.product);
        for(const p of products)
        {
            if(await p.textContent()==productName)
            {
                await p.click();
                break;
            }
        }

    }
}