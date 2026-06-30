import mongoose, { Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    householdId: { type: Schema.Types.ObjectId, ref: "Household", index: true },
    email: { type: String, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    avatarUrl: { type: String },
    role: {
      type: String,
      enum: ["head", "adult", "child"],
      required: true,
    },
    calendarSync: { type: Boolean, default: false },
    colorIndex: { type: Number, default: 0 },
    googleId: { type: String, unique: true, sparse: true },
    accessToken: { type: String },
    refreshToken: { type: String },
    tokenExpiry: { type: Date },
    inviteStatus: {
      type: String,
      enum: ["pending", "accepted", "none"],
      default: "none",
    },
  },
  { timestamps: true }
);

userSchema.index({ householdId: 1, role: 1 });

export type UserDocument = InferSchemaType<typeof userSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const User =
  mongoose.models.User ?? mongoose.model("User", userSchema);
