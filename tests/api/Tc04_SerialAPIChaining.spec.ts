import { test, expect } from '@playwright/test';
import { readingAPIPayload } from '../../src/utilities/readingAPI';

/*
Create booking -> Use the BookingId to get the booking details
create token and use the token to update/pathc or delete the booking
*/
test.describe.serial(`serial way of execution basics temporary`, async () => {

    let baseUrl = process.env.API_BASE!;
    let bookingId: number;
    let apiToken: string;
    test(`POST: create booking`, async ({ request }) => {
        let payload = await readingAPIPayload(`CreateBooking`);
        let resp = await request.post(`${baseUrl}/booking`, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: payload
        });
        expect(resp.status()).toBe(200);
        let jsonResp = await resp.json();
        bookingId = jsonResp.bookingid;

    });

    test(`GET: get booking with ID`, async ({ request }) => {
        let resp = await request.get(`${baseUrl}/booking/${bookingId}`)
        expect(resp.status()).toBe(200);
    })
    test(`PUT: update the booking`, async ({ request }) => {
        let payload = await readingAPIPayload('UpdateBooking')
        let authData = await readingAPIPayload('AuthData')
        let authValue = await request.post(`${baseUrl}/auth`, {
            headers: {
                'Content-Type': 'application/json'
            }, data: authData
        })
        let tokenvalue = await await authValue.json();
        apiToken = tokenvalue.token;
        let resp = await request.put(`${baseUrl}/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${apiToken}`
            }, data: payload
        })
        expect(resp.status()).toBe(200);
    })
    test(`PATCH: Partial update of the Booking`, async ({ request }) => {
        let patchData = await readingAPIPayload('PatchBooking');
        let resp = await request.patch(`${baseUrl}/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${apiToken}`
            }, data: patchData
        })
        expect(resp.status()).toBe(200);

    });
    test(`DELETE: deletion of the booking`, async ({ request }) => {
        let resp = await request.delete(`${baseUrl}/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${apiToken}`
            }
        })
        expect(resp.status()).toBe(201);
    })
})