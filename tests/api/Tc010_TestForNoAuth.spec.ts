import { test, expect } from '@playwright/test';
import { randomInt } from 'crypto';

test(`test with basic auth`, async ({ request }) => {
    const userName = 'postman', Password = 'password';
    const base64Auth = Buffer.from(`${userName}:${Password}`).toString('base64');

    let response = await request.get(`https://postman-echo.com/basic-auth`, {
        headers: {
            Authorization: `Basic ${base64Auth}`
        }
    });
    console.log(response)
})

test(`api test with api key`, async ({ request }) => {
    const apiKey = `e1a83ca8-c89e-40ef-ae2a-3c8b47be8f13`;

    let response = await request.get(`https://api.restful-api.dev/collections`, {
        headers: {
            'x-api-key': apiKey
        }
    });
    console.log(response.status())
    expect(response.status()).toBe(200);

})

test(`bearer token test`, async ({ request }) => {
    const bearerToke = `gorest_7R09C49H1VTpOAYnlLlYKMU6Lzsqvtw9Acwrvc6AMlN4aqxrQ`;
    let userData = {
        "name": "Aarav Sharma",
        "email": `aarav${randomInt(2, 99999999)}@exampl${randomInt(2, 99999999)}.com`,
        "gender": "male",
        "status": "active"
    }
    let response = await request.post(`https://gorest.co.in/public/v2/users`, {
        headers: {
            Authorization: `Bearer ${bearerToke}`,
            'Content-Type': 'application/json'
        }, data: JSON.stringify(userData)
    })
    console.log(response);
    expect(response.status()).toBe(201);

})

test(`get oauth code and run test`, async ({ request }) => {

    let baseUrl = "https://github.com/login/oauth/access_token";
    let queryParam = {
        client_id: "Ov23liDardA17QQJztFr",
        client_secret: "e52eb8e3144e01095f8b2c9ab32e9cf900065423",
        code: "678f0c9e2a108d3423cd"
    }
    let tokenRes = await request.get(`${baseUrl}`, {
        headers: {
            Accept: "application/json"
        }, params: queryParam
    })

    let jsonRes = await tokenRes.json();
    console.log(jsonRes, 'AUTH_TOKEN');
    if (!jsonRes.access_token)
        jsonRes.access_token = process.env.AUTH_TOKEN!
    let gitRepo = await request.get(`https://api.github.com/user/repos`, {
        headers: {
            Authorization: `BEarer ${jsonRes.access_token}`,
            Accept: "application/json"
        }
    })

    console.log(await gitRepo.json())

})