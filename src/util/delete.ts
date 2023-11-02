import { Snowflake } from "discord.js";

import fs from "fs";

import Upload from "../models/Upload";

export default async function (userId: Snowflake, file: string): Promise<Response> {
    const filePath = `uploads/${userId}/${file}`;

    if(!fs.existsSync(filePath)) return {
        success: false,
        response: "That file does not exist!"
    }

    fs.unlink(filePath, (err) => {
        if(err) return {
            success: false,
            response: "An error occurred!"
        }
    })

    await Upload.findOneAndDelete({ user: userId, name: file });

    return {
        success: true,
        response: `\`${file}\` has been deleted!`
    }
}

type Response = {
    success: boolean;
    response: string;
}
