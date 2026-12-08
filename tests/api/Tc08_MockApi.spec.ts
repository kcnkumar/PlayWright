import { test, expect } from '../../src/fixtures/pageFixture';
import { readingAPIPayload } from '../../src/utilities/readingAPI';


test(`Api mocking use case with playwright fruits rendering example`, async ({ page }) => {
    let mockData = await readingAPIPayload('ApiMockData');
    await page.route(`**/api-mocking/api/v1/fruits`, async rt => {
        await rt.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(mockData),

        })
    });
    await page.goto('https://demo.playwright.dev/api-mocking');
    await page.waitForTimeout(2500);
    await expect(page.getByText('Strawberry123')).toBeVisible();


})
//gorest.co.in
/*
let num=[10,20,30,40,50];
let res=0;
for(let i of num){
res=res+i
}
console.log(res);


let data=[1,2,3,4,5,6,7,8,9,10];
let eve=[];
for(let i of data){
    if(i%2===0){
        console.log();        
        eve.push(i)
    }
}
let a = 5
console.log(++a)
console.log(typeof NaN);
console.log(Boolean("false"));
console.log("5" + + "5");
let x = 10;

function test()
{
console.log(x);
var x = 20;
}
test();

let num = 1213, rem = 0, rev = 0;

while (num > 0) {
    rem = num % 10;
    num = Math.floor(num / 10);
    rev = rev * 10 + rem;
}
console.log('***********************', rev);

//print pattern

for (let i = 1; i < 4; i++) {
    let pattern = ""
    for (let j = 1; j < 4; j++) {
        pattern = pattern+" *";
    }
    console.log((pattern));
    
}

for (let i = 1; i <= 4; i++) {
    let pattern = ""
    for (let j = 1; j < i; j++) {
        pattern = pattern+" *";
    }
    console.log((pattern));
    
}

*/