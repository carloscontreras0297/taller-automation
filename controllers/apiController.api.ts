import { APIRequestContext, expect } from '@playwright/test';
import { pathUrls } from "../utils/functions/pathUrls";
import { apiKeys } from '../utils/functions/obtainCredential';

// Playwright >= 1.66 waits for both the IPv4 and IPv6 DNS lookups before connecting.
// On networks where the IPv6 (AAAA) lookup is slow (~11s) the first request of every
// new request context is slow, so the timeout must cover it.
const API_TIMEOUT_MS = 20000;

export class ApiControllerApi {
    constructor(private request: APIRequestContext) { }

    async getUsersList(pageNumber: number) {
        const URL = pathUrls.reqresApi.users.userEndpoint().toString();
        const response = await this.request.get(URL, {
            params: {
                page: pageNumber,
            },
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKeys.reqResApi.apiKey,
            },
            timeout: API_TIMEOUT_MS,
            failOnStatusCode: true,
        });
        return {
            ok: response.ok(),
            status: response.status(),
            headers: response.headers(),
            responseBody: await response.json(),
        };
    }

    async createUser(name: string, job: string) {
        const URL = pathUrls.reqresApi.users.userEndpoint().toString();
        const response = await this.request.post(URL, {
            data: {
                name: name,
                job: job
            },
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKeys.reqResApi.apiKey,
            },
            timeout: API_TIMEOUT_MS,
            failOnStatusCode: true,
        });
        return {
            ok: response.ok(),
            status: response.status(),
            headers: response.headers(),
            responseBody: await response.json(),
        };
    }

    async deleteUser(userId: string) {
        const URL = pathUrls.reqresApi.users.deleteUserEndpoint(userId).toString();
        const response = await this.request.delete(URL, {
            headers: {
                'x-api-key': apiKeys.reqResApi.apiKey,
            },
            timeout: API_TIMEOUT_MS,
            failOnStatusCode: true,
        });
        return {
            ok: response.ok(),
            status: response.status(),
            headers: response.headers(),
            responseBody: await response.text(),
        };
    }
}

