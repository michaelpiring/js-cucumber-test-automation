// Import the necessary functions from WebDriverIO Cucumber framework
const { Given, When, Then } = require('@wdio/cucumber-framework');

// STEP 1: Navigate to the homepage
// This step runs when we see "Given I am on the homepage" in our feature file
Given('I am on the homepage', async function () {
    // Open Bing.com in the browser
    await browser.url('https://www.bing.com/');
});

// STEP 2: Search for something
// This step runs when we see "When I search for [something]" in our feature file
// The {string} captures whatever is in quotes and passes it as searchTerm
When('I search for {string}', async (searchTerm) => {
    // Find the search input box on Bing (id="sb_form_q")
    const searchInput = await $('#sb_form_q');
    
    // Print what we're searching for (helpful for debugging)
    console.log('Searching for:', searchTerm);
    
    // Clear any existing text in the search box
    await searchInput.clearValue();
    
    // Type our search term into the search box
    await searchInput.setValue(searchTerm);

    // Submit the search form using JavaScript (this is the key fix!)
    // We use browser.execute() to run JavaScript directly in the browser
    await browser.execute(() => {
        // Find the search form on the page
        const form = document.querySelector('form[id="sb_form"]');
        
        // If we found the form, submit it
        if (form) {
            form.submit();
        }
    });
    
    // Wait 3 seconds for the search results page to load
    await browser.pause(3000);
});

// STEP 3: Check that we got search results
// This step runs when we see "Then I should see results related to [something]"
Then('I should see results related to {string}', async function (searchTerm) {
    // Get the title of the current page
    const pageTitle = await browser.getTitle();
    
    // Print the page title (helpful for debugging)
    console.log('Page title:', pageTitle);
    
    // Check if search results exist on the page
    // We look for elements with class "b_algo" which are Bing's search result containers
    const searchResults = await $$('.b_algo');
    
    // Print how many search results we found
    console.log('Number of search results found:', searchResults.length);
    
    // ASSERTION 1: Check that the page title contains our search term
    // This confirms the search actually executed
    expect(pageTitle.toLowerCase()).toContain(searchTerm.toLowerCase());
    
    // ASSERTION 2: Check that we have at least 1 search result
    // This confirms we got actual results
    expect(searchResults.length).toBeGreaterThan(0);
});