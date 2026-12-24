Feature: Login Locked Out User

Scenario: Locked out user
    Given I am on the login page
    When I enter my username "locked_out_user"
    And I enter my password "secret_sauce"
    And I click on the login button
    Then I should see the error "Sorry, this user has been locked out"
