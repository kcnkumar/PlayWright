import { test, expect, request } from '@playwright/test'
import fs from 'fs'

// const baseUrl = "https://restful-booker.herokuapp.com"

test(`post with Manual payload`, async ({ request }) => {
    let payload = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
    }
    let res = await request.post(`${process.env.API_BASE}/booking`,
        {
            headers:
            {
                'Content-Type': 'application/json'
            }, data: payload
        });
    expect(res.status()).toBe(200);
    expect(res.statusText()).toBe("OK");
    let jsonRes = await res.json();
    console.log(jsonRes.bookingid);
    
    expect(jsonRes.bookingid).toEqual(expect.any(Number));
    expect(jsonRes.booking.firstname).toBe("Jim");
    expect(jsonRes.booking).toMatchObject(payload);

});

test(`read post from json`, async({request})=>{
let payload = await JSON.parse(fs.readFileSync("src/testData/apiData/CreateBooking.json","utf-8"))
    let resp = await request.post(`${process.env.API_BASE}/booking`,
        {
            headers:
            {
                'Content-Type': 'application/json'
            }, data: payload
        });
    expect(resp.status()).toBe(200);
    expect(resp.statusText()).toBe("OK")
    let jsonRes = await resp.json();
    expect(jsonRes.bookingid).toEqual(expect.any(Number));
})