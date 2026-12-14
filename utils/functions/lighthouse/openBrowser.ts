import path from 'path'
import os from 'os'
import {chromium} from '@playwright/test'
import getPort from 'get-port'

export async function openBrowser() {
    const port = await getPort()
    const userDataDir = path.join(os.tmpdir(), 'pw', String(Math.random()))
    const browser = await chromium.launchPersistentContext(userDataDir, {
        args: [`--remote-debugging-port=${port}`],
    })
    const page = await browser.newPage()

    return {browser, page, port}
}
