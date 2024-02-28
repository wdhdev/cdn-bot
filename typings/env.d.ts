import { Snowflake } from "discord.js";

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            cdn_port: number;
            clientId: Snowflake;
            clientSecret: string;
            database: string;
            oauth_url: string;
            sentry_dsn: string;
            token: string;
        }
    }
}

export {};
