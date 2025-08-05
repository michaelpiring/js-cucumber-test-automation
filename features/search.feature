Feature: Search functionality

Scenario: Search on the homepage
  Given I am on the homepage
  When I search for "Panda"
  Then I should see results related to "Panda"