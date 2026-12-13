import {chromium, defineConfig, devices, webkit} from '@playwright/test'

export default defineConfig(
    {
        testDir: './tests',
        testMatch: '**/*.spec.js',
        timeout: 30*1000,
        expect: {
            timeout: 5*1000
        },
        reporter: 'html',
        fullyParallel: false,
        retries: 1,
        workers: 1,

        projects:[
            {
                name: 'chrome',
                use:
                {
                    browserName: 'chromium',
                    headless: false,
                    trace: 'on-first-retry',
                    screenshot: false,
                    video: 'off',
                    ignoreHTTPSErrors: true,
                    ...devices['Desktop Chrome']
                }
            },
            {
                name: 'firefox',
                use: {
                    browserName: 'firefox',
                    headless: true,
                    trace: 'off',
                    screenshot: 'off',
                    video: 'off',
                    ignoreHTTPSErrors: true,
                    ...devices['Desktop Firefox']
                }
            }
        ]
    }
)