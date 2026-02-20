const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    console.log('Navigating...');
    try {
        await page.goto('https://qa.admin.ciphertc.com', { waitUntil: 'load', timeout: 30000 });
        console.log('Final URL:', page.url());
        await page.waitForTimeout(5000);
        await page.screenshot({ path: 'home_page.png' });
        console.log('Screenshot saved to home_page.png');
    } catch (e) {
        console.error('Error:', e);
        await page.screenshot({ path: 'error_page.png' });
    }
    await browser.close();
})();
