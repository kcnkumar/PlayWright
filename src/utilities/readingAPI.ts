import fs from "fs";

export async function readingAPIPayload(fileName: string): Promise<any> {
    return await JSON.parse(fs.readFileSync(`src/testData/apiData/${fileName}.json`, "utf-8"))
}