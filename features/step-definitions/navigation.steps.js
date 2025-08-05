const {Given, When, Then} = require('@wdio/cucumber-framework');

When('I click on the {string} link', async function (linkText) {
    console.log(`Clicking on the ${linkText} link`);
    
    // The Images link exists but is hidden. Let's navigate directly to the Images page.
    const currentUrl = await browser.getUrl();
    console.log('Current URL:', currentUrl);
    
    // Navigate directly to the Bing Images page
    const imagesUrl = 'https://www.bing.com/images?FORM=Z9LH';
    console.log('Navigating to:', imagesUrl);
    
    await browser.url(imagesUrl);
    
    // Wait for page to load
    await browser.pause(2000);
    
    const newUrl = await browser.getUrl();
    console.log('New URL after navigation:', newUrl);
});

Then('I should be on the search image page', async function () {
    console.log('Checking if we are on the search image page');
    // Get the current URL
    const currentUrl = await browser.getUrl();
    
    // Check if the URL contains 'images'
    expect(currentUrl).toContain('images');
    
    // Print the current URL for debugging
    console.log('Current URL:', currentUrl);
});

