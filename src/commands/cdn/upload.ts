import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { Attachment, CommandInteraction } from "discord.js";

import axios from "axios";
import { emojis as emoji, main } from "../../config";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

import Upload from "../../models/Upload";

const command: Command = {
    name: "upload",
    description: "Upload a file to the CDN.",
    options: [
        {
            type: 11,
            name: "file",
            description: "The file to upload to the CDN.",
            required: true
        }
    ],
    default_member_permissions: null,
    botPermissions: [],
    enabled: true,
    deferReply: true,
    ephemeral: false,
    async execute(interaction: CommandInteraction, client: ExtendedClient, Discord: typeof import("discord.js")) {
        try {
            const file: Attachment = interaction.options.get("file").attachment;

            const id = randomUUID().slice(0, 8);
            const fileExtension = path.extname(file.name);
            const fileName = `${id}${fileExtension}`;

            fs.mkdirSync(`uploads/${interaction.user.id}`, { recursive: true });

            const response = await axios.get(file.url, { responseType: "stream" });
            const writer = fs.createWriteStream(`uploads/${interaction.user.id}/${fileName}`);

            await response.data.pipe(writer);

            await new Upload({
                user: interaction.user.id,
                name: fileName,
                timestamp: Date.now(),
                file: file
            }).save()

            await new Promise((resolve, reject) => {
                writer.on("finish", resolve);
                writer.on("error", reject);
            })

            const uploaded = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setDescription(`${emoji.tick} Your file has been uploaded to the CDN as \`${fileName}\`!`)

            const buttons: any = new Discord.ActionRowBuilder()
                .addComponents (
                    new Discord.ButtonBuilder()
                        .setStyle(Discord.ButtonStyle.Link)
                        .setLabel("View")
                        .setURL(`https://${main.domain}/${interaction.user.id}/${fileName}`)
                )

            await interaction.editReply({ embeds: [uploaded], components: [buttons] });
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;
