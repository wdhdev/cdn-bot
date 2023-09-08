import { Snowflake } from "discord.js";

import cap from "./cap";
import fs from "fs";

export default function (userId: Snowflake): Response {
    if(!fs.existsSync(`uploads/${userId}`)) return {
        success: false,
        response: "You do not have any uploads!"
    }

    const files = fs.readdirSync(`uploads/${userId}`);

    if(files.length === 0) return {
        success: false,
        response: "You do not have any uploads!"
    }

    const fileList = files.map(file => `[${file}](https://disgd.wdh.gg/${userId}/${file})`).join("\n");

    return {
        success: true,
        response: cap(fileList, 2000)
    }
}

type Response = {
    success: boolean;
    response: string;
}
