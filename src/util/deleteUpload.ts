import { Snowflake } from "discord.js";

import fs from "fs";

export default function (userId: Snowflake, file: string): Response {
    const filePath = `uploads/${userId}/${file}`;
    const dataPath = `data/${userId}/${file}.json`;

    if(!fs.existsSync(filePath)) return {
        success: false,
        response: "That file does not exist!"
    }

    fs.unlink(filePath, (err) => {
        if(err) {
            return {
                success: false,
                response: "An error occurred!"
            }
        }
    })

    if(fs.existsSync(dataPath)) {
        fs.unlink(dataPath, (err) => {});
    }

    return {
        success: true,
        response: `\`${file}\` has been deleted!`
    }
}

type Response = {
    success: boolean;
    response: string;
}
