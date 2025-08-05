Feature: Navigation functionality

@main
Scenario: Navigate to Search Image Page
    Given I am on the homepage
    When I click on the "images" link
    Then I should be on the search image page