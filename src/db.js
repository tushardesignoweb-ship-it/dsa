import Dexie from "dexie";

export const db = new Dexie("ReactAppDB");

db.version(1).stores({
  users: "id,name,email", // id = primary key
});
