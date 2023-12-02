import Command from "../../classes/Command";
import ExtendedClient from "../../classes/ExtendedClient";
import { CommandInteraction } from "discord.js";

import { emojis as emoji } from "../../config";
import getUploads from "../../util/getUploads";

const command: Command = {
    name: "uploads",
    description: "Get all of your CDN uploads.",
    options: [],
    default_member_permissions: null,
    botPermissions: [],
    enabled: true,
    deferReply: true,
    ephemeral: true,
    async execute(interaction: CommandInteraction, client: ExtendedClient, Discord: typeof import("discord.js")) {
        try {
            const res = getUploads(interaction.user.id);

            if(!res.success) {
                const error = new Discord.EmbedBuilder()
                    .setColor(client.config_embeds.error)
                    .setDescription(`${emoji.cross} ${res.response}`)

                await interaction.editReply({ embeds: [error] });
                return;
            }

            const uploads = new Discord.EmbedBuilder()
                .setColor(client.config_embeds.default)
                .setTitle("Your Uploads")
                .setDescription(res.response)

            await interaction.editReply({ embeds: [uploads] });
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;
