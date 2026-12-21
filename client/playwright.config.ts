import {defineConfig} from '@playwright/test';
import { cwd } from 'process';

export default defineConfig({
    testDir: './tests',
    workers: 1,
    use: {baseURL: 'http://localhost:5174'},


    // recall  webServer setup 
    webServer: [
        {
            command:,
            cwd: '../server',
            url: 'http://localhost:4000/api/poducts',
            reuseExistingServer: false
        },
        {
            command: 'npm run dev',
            url: 'http:://localhost:5173',
            reuseExistingServer: false,
        },
    ],

})