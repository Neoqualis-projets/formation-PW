import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage"; 
import { CartPage } from "../pages/CartePage";


//test("ajouter un produit au panier", async ({ page }) => {
  //connexion
  ///await page.goto("https://www.saucedemo.com/");
  //await page.locator("#user-name").fill("standard_user");
  //await page.locator("#password").fill("secret_sauce");
  //await page.locator("#login-button").click();
  //ajouter un produit au panier
 // await page.locator("#add-to-cart-sauce-labs-backpack").click();
  //await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

  // ouvrir le panier et vérifier que le produit est présent
 // await page.locator(".shopping_cart_link").click();
  //await expect(page.locator(".cart_item")).toHaveCount(1);
//});
test("ajouter un produit au panier", async ({ page }) => {
  
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  
  //connexion
  
  await loginPage.gotosaucedemo();
  await loginPage.login("standard_user", "secret_sauce");
  
  //ajouter un produit au panier
  
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText("1");
  
  // ouvrir le panier et vérifier que le produit est présent
  await inventoryPage.openCart();
  await expect(cartPage.items).toHaveCount(1);

});
