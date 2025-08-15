import { model, Schema } from "mongoose";
import { baseSchema } from "../../../model/base.model";


const roleSchema = new Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true, unique: true },
    ...baseSchema
}, {
    timestamps: true
})



export default model('Role', roleSchema);