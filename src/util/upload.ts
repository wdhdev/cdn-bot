import { Attachment, Snowflake } from "discord.js";

import axios from "axios";
import fs from "fs";

import Upload from "../models/Upload";

export default async function (file: Attachment, userId: Snowflake, fileName: string): Promise<any> {
    const response = await axios.get(file.url, { responseType: "stream" });
    const writer = fs.createWriteStream(`uploads/${userId}/${fileName}`);

    await response.data.pipe(writer);

    await new Upload({
        user: userId,
        name: fileName,
        timestamp: Date.now(),
        file: file
    }).save()

    // return new Promise((resolve, reject) => {
    //     writer.on("finish", resolve);
    //     writer.on("error", reject);
    // })
    return true;
}
