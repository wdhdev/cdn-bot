import { ColorResolvable, EmojiResolvable, Snowflake } from "discord.js";

const embeds: { [key: string]: ColorResolvable } = {
    default: "#0096FF",
    error: "#E74C3C"
}

const emojis: { [key: string]: EmojiResolvable } = {
    connection_bad: "",
    connection_excellent: "",
    connection_good: "",
    cross: "",
    ping: "",
    reply: "",
    tick: ""
}

const main = {
    domain: "",
    owner: "" as Snowflake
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
