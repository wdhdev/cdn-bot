import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { CommandInteraction } from "discord.js";

import cap from "../../util/cap";
import { emojis as emoji } from "../../config";
import fs from "fs";

const command: Command = {
    name: "upload-info",
    description: "Get information about a file on the CDN.",
    options: [
        {
            type: 3,
            name: "file",
            description: "The file to get information about.",
            required: true
        }
    ],
    default_member_permissions: null,
    botPermissions: [],
    enabled: true,
    deferReply: true,
    ephemeral: true,
    async execute(interaction: CommandInteraction, client: ExtendedClient & any, Discord: any) {
        try {
            const file = interaction.options.get("file").value as string;

            if(!fs.existsSync(`uploads/${interaction.user.id}/${file}`)) {
                const error = new Discord.EmbedBuilder()
                    .setColor(client.config_embeds.error)
                    .setDescription(`${emoji.cross} That file does not exist!`)

                await interaction.editReply({ embeds: [error] });
                return;
            }

            if(!fs.existsSync(`data/${interaction.user.id}/${file}.json`)) {
                const error = new Discord.EmbedBuilder()
                    .setColor(client.config_embeds.error)
                    .setDescription(`${emoji.cross} There is no data about that file!`)

                await interaction.editReply({ embeds: [error] });
                return;
            }

            const data = require(`../../../data/${interaction.user.id}/${file}.json`);

            const uploaded = (Number((BigInt(data.id) >> 22n) + 1420070400000n) / 1000).toString().slice(0, -4);

            const info = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setTitle(file)
                .addFields (
                    { name: "Original Name", value: cap(data.name, 1000), inline: true },
                    { name: "File Size", value: formatBytes(data.size), inline: true },
                    { name: "Uploaded", value: `<t:${uploaded}:R>`, inline: true }
                )

            await interaction.editReply({ embeds: [info] });
            return;
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;

function formatBytes(bytes: number, decimals: number = 2) {
    if (!+bytes) return "0 Bytes";

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
