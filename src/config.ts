import { ColorResolvable, EmojiResolvable, Snowflake } from "discord.js";

const embeds: { [key: string]: ColorResolvable } = {
    default: "#0096FF",
    error: "#E74C3C"
}

const emojis: { [key: string]: EmojiResolvable } = {
    connection_bad: "<:connection_bad:1149583879179612250>",
    connection_excellent: "<:connection_excellent:1149583873538260992>",
    connection_good: "<:connection_good:1149583875551539280>",
    cross: "<:cross:1149583869956329492>",
    ping: "<a:ping:1149583866684780626>",
    reply: "<:reply:1149583863333519390>",
    tick: "<:tick:1149583861416730695>"
}

const main = {
    domain: "wh.crystalcdn.com",
    owner: "853158265466257448" as Snowflake // williamharrison
}

export {
    embeds,
    emojis,
    main
}

export default {
    embeds,
    emojis,
    main
}
