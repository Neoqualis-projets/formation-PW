export class Product {
  name: string;
  price: number;
 
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}
await expect(page.locator('div.login_logo')).toBeVisible();