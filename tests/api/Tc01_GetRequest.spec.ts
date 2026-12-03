import { test, expect, APIResponse, request } from '@playwright/test';

const baseUrl = "https://restful-booker.herokuapp.com"
test(`get all bookings`, async ({ request }) => {
    let res: APIResponse = await request.get("https://restful-booker.herokuapp.com/booking");

    expect(res.status()).toBe(200);
    expect(res.statusText()).toBe("OK");
    // console.log(await res.body());
    // console.log(await res.json());
    // console.log(await res.text());

})

test(`get from base url ${baseUrl}`, async ({ request }) => {
    let res: APIResponse = await request.get(`${baseUrl}/booking`)
    expect(res.status()).toBe(200);
    expect(res.statusText()).toBe("OK");
})

test(`get from base url ${baseUrl} with query param`, async ({ request }) => {
    let res: APIResponse = await request.get(`${baseUrl}/booking`, {params:{firstname:'sally',lastname:'brown'}})
    expect(res.status()).toBe(200);
    expect(res.statusText()).toBe("OK");
    console.log(await res.json());
    
});