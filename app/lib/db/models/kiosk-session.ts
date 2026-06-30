import mongoose, { Schema, type InferSchemaType } from "mongoose";

const kioskSessionSchema = new Schema({
  householdId: {
    type: Schema.Types.ObjectId,
    ref: "Household",
    required: true,
    index: true,
  },
  activatedBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  deviceToken: { type: String, required: true, unique: true },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export type KioskSessionDocument = InferSchemaType<
  typeof kioskSessionSchema
> & { _id: mongoose.Types.ObjectId };

export const KioskSession =
  mongoose.models.KioskSession ??
  mongoose.model("KioskSession", kioskSessionSchema);
