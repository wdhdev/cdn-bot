import { model, Schema } from "mongoose";

const schema = new Schema({
    user: String,
    name: String,
    timestamp: String,
    file: Object
})

export default model("uploads", schema, "uploads");
