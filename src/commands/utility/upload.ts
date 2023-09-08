import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { Attachment, CommandInteraction } from "discord.js";

import cap from "../../util/cap";
import { emojis as emoji, main } from "../../config";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import upload from "../../util/upload";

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
    async execute(interaction: CommandInteraction, client: ExtendedClient & any, Discord: any) {
        try {
            const file: Attachment = interaction.options.get("file").attachment;

            const id = randomUUID().slice(0, 8);

            const fileExtension = path.extname(file.name);

            fs.mkdirSync(`uploads/${interaction.user.id}`, { recursive: true });

            await upload(file, interaction.user.id, `${id}${fileExtension}`);

            const uploaded = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setDescription(`${emoji.tick} \`${cap(file.name, 500)}\` has been uploaded to the CDN!`)
                .addFields (
                    { name: "URL", value: `https://${main.domain}/${interaction.user.id}/${id}${fileExtension}` }
                )

            const buttons = new Discord.ActionRowBuilder()
                .addComponents (
                    new Discord.ButtonBuilder()
                        .setStyle(Discord.ButtonStyle.Link)
                        .setLabel("View")
                        .setURL(`https://${main.domain}/${interaction.user.id}/${id}${fileExtension}`)
                )

            await interaction.editReply({ embeds: [uploaded], components: [buttons] });
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;
