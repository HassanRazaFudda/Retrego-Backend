export const baseSchema = {
    isDeleted: { type: Boolean, required: false, default: false },
    deletedAt: { type: Date, required: false },
    createdBy: { type: String, required: false },
    updatedBy: { type: String, required: false },
    deletedBy: { type: String, required: false },
    metadata: { type: Object, required: false }
}