import { test, expect, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import connexion from "../data/connexion.json";
import users from "../data/users.json";

// Une fonction réutilisable--------------------------------------------------------
//async function se_connecter(page: Page, username: string, password: string) {
//  await page.goto('https://www.saucedemo.com/');
//  await page.locator('#user-name').fill(username);
//  await page.locator('#password').fill(password);
//  await page.locator('#login-button').click();
//}
//-----------------------------------------------------------------------------------

//test.beforeEach(async ({ page }) => {
// await se_connecter(page, 'standard_user', 'secret_sauce');
//});
test.describe("Login tests", () => {
  test("Login test reussi", { tag: "@louiza" }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username, connexion.password);

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.getByText("Products", { exact: true })).toBeVisible();
    await expect(page).toHaveScreenshot("ma_photo.png");
  });

  test.skip("Login avec compte bloqué", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username_locked, connexion.password);
    //await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
    await expect(loginPage.errorMessage).toContainText(
      "Sorry, this user has been locked out",
    );
  });

  test("Mauvais mot de passe", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username, connexion.password_invalid);
    await page.locator("#login-button").click();
    //await expect(page.locator('[data-test="error"]')).toContainText('do not match any user');
    await expect(loginPage.errorMessage).toContainText("do not match any user1");
  });

  //cas de test avec boucle pour tester plusieurs combinaisons de login et mot de passe
  test.skip("Login avec plusieurs combinaisons", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();

    for (const user of users) {
      await loginPage.login(user.username, user.password);

      //console.log(`Test de connexion avec ${user.username} et ${user.password}`);
      //console.log('Message d\'erreur attendu:' + user.error);
    }
  }); // fin de boucle for
}); // fin de describe
