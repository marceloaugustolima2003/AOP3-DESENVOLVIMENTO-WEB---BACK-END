const puppeteer = require('puppeteer');
(async () => {
    try {
        const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
        const page = await browser.newPage();
        await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
        // Make sure we simulate logging in or wait for the app to initialize if it needs mock data
        // Let's just execute the click via evaluate since puppeteer might think it's not visible
        await page.evaluate(() => {
            document.querySelector('#export-dashboard-pdf').click();
        });

        // Wait for modal to be visible
        await page.waitForSelector('#export-pdf-modal:not(.hidden)', { timeout: 2000 });

        console.log("Success: Export modal appeared when clicking Dashboard export button.");
        await browser.close();
    } catch(e) {
        console.error("Test failed: ", e);
        process.exit(1);
    }
})();
