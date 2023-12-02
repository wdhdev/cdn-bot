import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { CommandInteraction } from "discord.js";

import deleteUpload from "../../util/delete";
import { emojis as emoji, main } from "../../config";

const command: Command = {
    name: "delete",
    description: "Delete a file from the CDN.",
    options: [
        {
            type: 3,
            name: "file",
            description: "The file to delete from the CDN.",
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
            let file = (interaction.options.get("file").value as string).replace(`https://${main.domain}/${interaction.user.id}/`, "");

            const res = await deleteUpload(interaction.user.id, file);

            if(!res.success) {
                const error = new Discord.EmbedBuilder()
                    .setColor(client.config_embeds.error)
                    .setDescription(`${emoji.cross} ${res.response}`)

                await interaction.editReply({ embeds: [error] });
                return;
            }

            const deleted = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setDescription(`${emoji.tick} ${res.response}`)

            await interaction.editReply({ embeds: [deleted] });
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;
