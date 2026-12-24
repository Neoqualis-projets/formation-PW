Feature: Login
 
  Scenario: Successful login
    Given I am on the login page
    When I enter my username "standard_user"
    And I enter my password "secret_sauce"
    And I click on the login button
    Then I should see the products page


