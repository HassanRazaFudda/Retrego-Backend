import { model, Schema } from "mongoose";
import { baseSchema } from "../../../model/base.model";

export enum UserRole {
    USER = 'user',
    ADMIN = 'admin'
}
const UserSchema = new Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    companyName: { type: String, default: "" },
    country: { type: String, default: "" },
    gender: { type: String, default: "" },
    dateOfBirth: { type: Date, required: false },
    email: { type: String, required: false },
    phoneNumber: { type: String, required: true },
    profilePicUrl: { type: String, required: false },
    active: { type: Boolean, required: false, default: true },
    ...baseSchema
}, {
    timestamps: true
})

export default model('User', UserSchema);