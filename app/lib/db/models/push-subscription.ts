import mongoose, { Schema, type InferSchemaType } from "mongoose";

const pushSubscriptionSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  householdId: {
    type: Schema.Types.ObjectId,
    ref: "Household",
    required: true,
  },
  endpoint: { type: String, required: true },
  p256dh: { type: String, required: true },
  auth: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export type PushSubscriptionDocument = InferSchemaType<
  typeof pushSubscriptionSchema
> & { _id: mongoose.Types.ObjectId };

export const PushSubscription =
  mongoose.models.PushSubscription ??
  mongoose.model("PushSubscription", pushSubscriptionSchema);
