let baseUrl = process.env.API_BASE!;
import { test, expect } from '@playwright/test';
import { readingAPIPayload } from '../../src/utilities/readingAPI';

let bookingId: number;
let CreatedBookingData: any;
let AuthToken: string;
test.beforeEach(async ({ request }) => {
    let postPayload = await readingAPIPayload('CreateBooking');
    let authData = await readingAPIPayload('AuthData');
    let resp = await request.post(`${baseUrl}/booking`,
        {
            headers: {
                'Content-Type': 'application/json'
            }, data: postPayload
        });
    expect(resp.status()).toBe(200);
    CreatedBookingData = await resp.json();
    bookingId = CreatedBookingData.bookingid;

    console.log(`Booking is created with id ${bookingId}`);
    let authResp = await request.post(`${baseUrl}/auth`, {
        headers:
        { 'Content-Type': 'application/json' },
        data: authData
    })
    const authRespJson = await authResp.json();
    AuthToken = authRespJson.token;
});

test.skip(`POST_ create booking : GET-validate by getting the same with booking ID`, async ({ request }) => {
    let putPayload = await readingAPIPayload('UpdateBooking');
    let patchPayload = await readingAPIPayload('PatchBooking');
    console.log(`Booking is created with id ${bookingId}`);
    let getResp = await request.get(`${baseUrl}/booking/${bookingId}`)
    let gertRespJson = await getResp.json();
    expect(getResp.status()).toBe(200);
    // console.log(jsonData , '\n' , gertRespJson)
    expect(CreatedBookingData.booking.firstname).toMatch(gertRespJson.firstname);
    console.log(`get Booking with id ${CreatedBookingData.bookingid} is completed`);
    
    console.log(`Booking is upating with id ${bookingId}`);
    let putResp = await request.put(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${AuthToken}`
        },
        data: putPayload
    })
    let putRespJson = await putResp.json();
    expect(putResp.status()).toBe(200);
    // console.log(putRespJson);    
    expect(putRespJson.lastname).toMatch("Updated Name");
    console.log(`Booking is partially upating with id ${bookingId}`);
    let patchResp = await request.patch(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${AuthToken}`
        }, data: patchPayload
    })
    let patchRespJson = await patchResp.json();
    expect(patchResp.status()).toBe(200);
    console.log(`Deleting the Booking with id ${bookingId}`);
    let delResp = await request.delete(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${AuthToken}`
        }
    });
    expect(delResp.status()).toBe(201);
})

test(`POST_ create booking : UPDATE-validate by getting the same with booking ID`, async ({ request }) => {
    let putPayload = await readingAPIPayload('UpdateBooking');
    
    console.log(`Booking is upating with id ${bookingId}`);
    let putResp = await request.put(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${AuthToken}`
        },
        data: putPayload
    })
    let putRespJson = await putResp.json();
    expect(putResp.status()).toBe(200);
    // console.log(putRespJson);    
    expect(putRespJson.lastname).toMatch("Updated Name");
    console.log(`Booking is partially upating with id ${bookingId}`);
});

test(`POST_ create booking : PATCH-validate by getting the same with booking ID`, async ({ request }) => {
    let patchPayload = await readingAPIPayload('PatchBooking');
  
    console.log(`Booking is upating with id ${bookingId}`);
    console.log(`Booking is partially upating with id ${bookingId}`);
    let patchResp = await request.patch(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${AuthToken}`
        }, data: patchPayload
    })
    let patchRespJson = await patchResp.json();
    expect(patchResp.status()).toBe(200);
});

test(`POST_ create booking : Delete-validate by Deleting same  the same with booking ID`, async ({ request }) => {
  
    let delResp = await request.delete(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${AuthToken}`
        }
    });
    expect(delResp.status()).toBe(201);
})

test(`POST_ create booking : Delete- the same and try to GET deleted booking ID`, async ({ request }) => {
    console.log(`Booking is created with id ${bookingId}`);
    
    let delResp = await request.delete(`${baseUrl}/booking/${bookingId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': `token=${AuthToken}`
        }
    });
    expect(delResp.status()).toBe(201);

    let getResp = await request.get(`${baseUrl}/booking/${bookingId}`)
    expect(getResp.status()).toBe(404);
})