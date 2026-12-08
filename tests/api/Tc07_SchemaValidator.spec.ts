import { test, expect } from '@playwright/test';
import { readingAPIPayload } from '../../src/utilities/readingAPI';
import Ajv from 'ajv';
const ajv = new Ajv();

const baseUrl = process.env.API_BASE!;
const schemaData =
{
    "type": "object",
    "properties": {
        "bookingid": {
            "type": "number"
        },
        "booking": {
            "type": "object",
            "properties": {
                "firstname": {
                    "type": "string"
                },
                "lastname": {
                    "type": "string"
                },
                "totalprice": {
                    "type": "number"
                },
                "depositpaid": {
                    "type": "boolean"
                },
                "bookingdates": {
                    "type": "object",
                    "properties": {
                        "checkin": {
                            "type": "string"
                        },
                        "checkout": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "checkin",
                        "checkout"
                    ]
                },
                "additionalneeds": {
                    "type": "string"
                }
            },
            "required": [
                "firstname",
                "lastname",
                "totalprice",
                "depositpaid",
                "bookingdates",
                "additionalneeds"
            ]
        }
    },
    "required": [
        "bookingid",
        "booking"
    ]
}
test(`schema validation `, async ({ request }) => {
    const createData = await readingAPIPayload('CreateBooking');
    let creatResp = await request.post(`${baseUrl}/booking`, {
        headers: {
            "Content-Type": "application/json"
        }, data: createData
    })
    let creatRespJson = await creatResp.json();
    let validate = ajv.compile(schemaData);
    let isValidated = validate(creatRespJson);
    console.log(isValidated);
    if (!isValidated)
        console.log(isValidated);
    expect(isValidated).toBeTruthy();
})