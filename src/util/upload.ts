import { Attachment, Snowflake } from "discord.js";

import axios from "axios";
import fs from "fs";

export default async function (file: Attachment, userId: Snowflake, fileName: string): Promise<any> {
    const response = await axios.get(file.url, { responseType: "stream" });
    const writer = fs.createWriteStream(`uploads/${userId}/${fileName}`);

    response.data.pipe(writer);

    generateData(file, userId, fileName);

    return new Promise((resolve, reject) => {
        writer.on("finish", resolve);
        writer.on("error", reject);
    })
}

export function generateData(file: Attachment, userId: Snowflake, fileName: string) {
    const jsonData = JSON.stringify(file);

    fs.mkdirSync(`data/${userId}`, { recursive: true });

    fs.writeFile(`data/${userId}/${fileName}.json`, jsonData, (err) => {
        if(err) {
            return false;
        } else {
            return true;
        }
    })
}
