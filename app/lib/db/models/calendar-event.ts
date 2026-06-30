import mongoose, { Schema, type InferSchemaType } from "mongoose";

const calendarEventSchema = new Schema({
  householdId: {
    type: Schema.Types.ObjectId,
    ref: "Household",
    required: true,
    index: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  googleEventId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  allDay: { type: Boolean, default: false },
  recurrence: { type: String },
  status: {
    type: String,
    enum: ["confirmed", "tentative", "cancelled"],
    default: "confirmed",
  },
  syncedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

calendarEventSchema.index({ householdId: 1, startTime: 1, endTime: 1 });
calendarEventSchema.index({ userId: 1, googleEventId: 1 }, { unique: true });

export type CalendarEventDocument = InferSchemaType<
  typeof calendarEventSchema
> & { _id: mongoose.Types.ObjectId };

export const CalendarEvent =
  mongoose.models.CalendarEvent ??
  mongoose.model("CalendarEvent", calendarEventSchema);
