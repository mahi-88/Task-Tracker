import prisma from "../prismaClientNew.js";

/**
 * data = { title, description, status, priority, userId }
 */
export const createTask = async (data) => {
  return prisma.task.create({ data });
};

export const getTasksByUser = async (userId) => {
  return prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export const getTaskById = async (taskId, userId) => {
  return prisma.task.findFirst({
    where: { id: Number(taskId), userId: Number(userId) },
  });
};

export const updateTask = async (taskId, userId, updates) => {
  // ensure task belongs to user
  const task = await prisma.task.findFirst({ where: { id: Number(taskId), userId: Number(userId) } });
  if (!task) return null;

  return prisma.task.update({
    where: { id: Number(taskId) },
    data: updates,
  });
};

export const deleteTask = async (taskId, userId) => {
  const task = await prisma.task.findFirst({ where: { id: Number(taskId), userId: Number(userId) } });
  if (!task) return null;

  return prisma.task.delete({ where: { id: Number(taskId) } });
};
