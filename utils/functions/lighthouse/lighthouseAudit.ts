import lighthouse from 'lighthouse'
import {Page} from '@playwright/test'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'
import {ReportGenerator} from 'lighthouse/report/generator/report-generator.js'
import * as fs from 'fs'
import path from "path";

export type Thresholds = Record<string, number>

const defaultThresholds: Thresholds = {
    performance: 100,
    accessibility: 100,
    'best-practices': 100,
    seo: 100,
}

export async function lighthouseAudit(
    port: number,
    page: Page,
    reportName: string,
    thresholds: Thresholds = defaultThresholds,
) {
    const runnerResult = await lighthouse(
        page.url(),
        {
            port,
            logLevel: 'silent',
            // Keep the browser session (e.g. logged-in user) while auditing.
            disableStorageReset: true,
            // Only audit the categories we have thresholds for.
            onlyCategories: Object.keys(thresholds),
        },
        desktopConfig,
    )

    if (!runnerResult) {
        throw new Error(`Lighthouse returned no result for "${reportName}"`)
    }

    const {lhr} = runnerResult

    // Same behavior as before (ignoreError: true): report mismatches, never fail the test.
    for (const [category, minScore] of Object.entries(thresholds)) {
        const rawScore = lhr.categories[category]?.score
        const score = typeof rawScore === 'number' ? rawScore * 100 : 0
        if (score < minScore) {
            console.warn(`[lighthouse] ${reportName} - ${category}: ${score} (expected >= ${minScore})`)
        }
    }

    const a11yScoreRaw = lhr.categories.accessibility.score
    const a11yScore = typeof a11yScoreRaw === 'number' ? a11yScoreRaw * 100 : 0
    // The 'html' format always yields a single string (the typings also allow string[] for 'csv'/'json').
    const htmlReport = ReportGenerator.generateReport(lhr, 'html') as string

    try {
        const dir = './reports/lighthouse-report/';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, {recursive: true});
        }

        const filePath = path.join(dir, `${a11yScore}% ${reportName}.html`);
        fs.writeFileSync(filePath, htmlReport);
    } catch (error) {
        console.error("Error writing file:", error);
    }

    return {reportName, a11yScore};
}
