import { db } from "./db";

export const addUser = async (user) => {
  await db.users.put(user);
};

export const getUsers = async () => {
  return await db.users.toArray();
};

export const deleteUser = async (id) => {
  await db.users.delete(id);
};
