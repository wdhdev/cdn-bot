import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { CommandInteraction } from "discord.js";

import cap from "../../util/cap";
import { emojis as emoji, main } from "../../config";
import fs from "fs";

import Upload from "../../models/Upload";

const command: Command = {
    name: "info",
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
    async execute(interaction: CommandInteraction, client: ExtendedClient, Discord: typeof import("discord.js")) {
        try {
            const file = (interaction.options.get("file").value as string).replace(`https://${main.domain}/${interaction.user.id}/`, "");

            if(!fs.existsSync(`uploads/${interaction.user.id}/${file}`)) {
                const error = new Discord.EmbedBuilder()
                    .setColor(client.config_embeds.error)
                    .setDescription(`${emoji.cross} That file does not exist!`)

                await interaction.editReply({ embeds: [error] });
                return;
            }

            const data = (await Upload.findOne({ user: interaction.user.id, name: file }));

            const info = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setTitle(file)
                .addFields (
                    { name: "Original Name", value: `\`${cap(data.file.name, 1000)}\``, inline: true },
                    { name: "Content Type", value: data.file.contentType || "*Unknown*", inline: true },
                    { name: "Size", value: formatBytes(data.file.size), inline: true },
                    { name: "Uploaded", value: `<t:${data.timestamp.toString().slice(0, -3)}:R>`, inline: true }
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
