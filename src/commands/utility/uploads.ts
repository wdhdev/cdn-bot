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
    async execute(interaction: CommandInteraction, client: ExtendedClient & any, Discord: any) {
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
                .setAuthor({ name: interaction.user.tag.endsWith("#0") ? interaction.user.username : interaction.user.tag, iconURL: interaction.user.displayAvatarURL({ extension: "png", forceStatic: false }), url: `https://discord.com/users/${interaction.user.id}` })
                .setTitle("Your Uploads")
                .setDescription(res.response)

            await interaction.editReply({ embeds: [uploads] });
        } catch(err) {
            client.logCommandError(err, interaction, Discord);
        }
    }
}

export = command;
