// Generated from: features\login.feature
import { test } from "../../fixtures/pages.ts";

test.describe('Login', () => {

  test('Successful login', async ({ Given, When, Then, And, inventoryPage, loginPage }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter my username "standard_user"', null, { loginPage }); 
    await And('I enter my password "secret_sauce"', null, { loginPage }); 
    await And('I click on the login button', null, { loginPage }); 
    await Then('I should see the products page', null, { inventoryPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I enter my username \"standard_user\"","stepMatchArguments":[{"group":{"start":20,"value":"\"standard_user\"","children":[{"start":21,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I enter my password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":20,"value":"\"secret_sauce\"","children":[{"start":21,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I click on the login button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see the products page","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 2c73050b