// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    timeout: 30 * 1000,
    use: {
        baseURL: 'http://localhost:8081',
        trace: 'retain-on-failure',
    },
    webServer: {
        command: 'npm run web',
        url: 'http://localhost:8081',
        timeout: 120 * 1000,
        reuseExistingServer: !process.env.CI,
    },
});
