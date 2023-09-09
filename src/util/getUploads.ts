import { Snowflake } from "discord.js";

import cap from "./cap";
import fs from "fs";

import { main } from "../config";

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

    return {
        success: true,
        response: cap(files.map((file: any) => `[${file}](https://${main.domain}/${userId}/${file})`).join("\n"), 2000),
        html: `<ul class="list-disc text-left">${files.map((file: any) => `<li><a class="text-blue-500 hover:text-blue-600" href="/${userId}/${file}">${file}</a></li>`).join("")}</ul>`,
        json: files
    }
}

type Response = {
    success: boolean;
    response: string;
    html?: string;
    json?: string[];
}
