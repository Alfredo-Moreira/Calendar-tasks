import mongoose, { Schema, type InferSchemaType } from "mongoose";

const householdSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    inviteCode: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export type HouseholdDocument = InferSchemaType<typeof householdSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Household =
  mongoose.models.Household ??
  mongoose.model("Household", householdSchema);
