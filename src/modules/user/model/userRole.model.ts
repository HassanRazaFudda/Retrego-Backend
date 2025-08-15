import { model, Schema } from "mongoose";
import { baseSchema } from "../../../model/base.model";


const UserRoleSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: Schema.Types.ObjectId, ref: 'Role', required: true },
    ...baseSchema
}, {
    timestamps: true
})


export default model('UserRole', UserRoleSchema);