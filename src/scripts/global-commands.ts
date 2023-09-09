import Command from "../classes/Command";
import ExtendedClient from "../classes/ExtendedClient";

import fs from "fs";
import { getDirs } from "../util/functions";
import { REST, Routes } from "discord.js";

require("dotenv").config();

export default async function (client: ExtendedClient) {
    const commands: Command[] = [];

    const rest = new REST({ version: "9" }).setToken(process.env.token);

    // Push Slash Commands
    await pushCommandsRoot();
    (await getDirs("./dist/commands")).forEach(dir => pushCommandsDir(dir));

    (async () => {
        try {
            console.log("Registering global commands...");

            const applicationCommands: any = await rest.put(Routes.applicationCommands(process.env.clientId), { body: commands });

            for(const command of applicationCommands) {
                client.commandIds.set(command.name, command.id);
            }

            console.log("Registered global commands!");
        } catch(err) {
            client.sentry.captureException(err);
            console.error(err);

            console.error("Failed to register global commands!");
        }
    })()

    // Slash Commands
    async function pushCommandsRoot() {
        const files = fs.readdirSync(`./dist/commands`).filter(file => file.endsWith(".js"));

        for(const file of files) {
            const command = require(`../commands/${file}`);
            if(command.enabled) commands.push(command);
        }
    }

    async function pushCommandsDir(dir: String) {
        const files = fs.readdirSync(`./dist/commands/${dir}`).filter(file => file.endsWith(".js"));

        for(const file of files) {
            const command = require(`../commands/${dir}/${file}`);
            if(command.enabled) commands.push(command);
        }
    }
}
