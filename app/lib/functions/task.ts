import { connectDB } from "@/lib/db/connect";
import { Task } from "@/lib/db/models";

export async function createTask(data: {
  householdId: string;
  createdBy: string;
  title: string;
  assignedTo?: string;
  description?: string;
  priority?: "low" | "medium" | "high";
  category?: string;
  dueDate?: Date;
}) {
  await connectDB();
  const task = await Task.create({ ...data, status: "pending" });
  return task.toObject();
}

export async function getTaskById(id: string) {
  await connectDB();
  return Task.findById(id).lean();
}

export async function getTasksByHousehold(
  householdId: string,
  filters?: {
    assignedTo?: string;
    status?: string;
    priority?: string;
    category?: string;
  }
) {
  await connectDB();

  const query: Record<string, unknown> = { householdId };
  if (filters?.assignedTo) query.assignedTo = filters.assignedTo;
  if (filters?.status) query.status = filters.status;
  if (filters?.priority) query.priority = filters.priority;
  if (filters?.category) query.category = filters.category;

  return Task.find(query).lean();
}

export async function updateTask(
  id: string,
  data: Record<string, unknown>
) {
  await connectDB();

  if (data.status === "completed") {
    data.completedAt = new Date();
  }

  return Task.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteTask(id: string) {
  await connectDB();
  return Task.findByIdAndDelete(id).lean();
}

export async function deleteCompletedTasksOlderThan(days: number) {
  await connectDB();

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  const result = await Task.deleteMany({
    status: "completed",
    completedAt: { $lt: cutoff },
  });

  return result.deletedCount;
}
