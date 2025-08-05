Feature: Search functionality

@smoke @main
Scenario: Search on the homepage
  Given I am on the homepage
  When I search for "Panda"
  Then I should see results related to "Panda"

@smoke
Scenario: Search food on the homepage
  Given I am on the homepage
  When I search for "Food"
  Then I should see results related to "Food"