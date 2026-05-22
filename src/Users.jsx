import React from "react";
import { useEffect, useState } from "react";
import { addUser, getUsers, deleteUser } from "./userService";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const handleAdd = async () => {
    await addUser({
      id: Date.now(),
      name: "Tushar",
      email: "tushar@gmail.com",
    });
    loadUsers();
  };

  return (
    <>
      <button onClick={handleAdd}>Add User</button>

      {users.map(u => (
        <div key={u.id}>
          {u.name}
          <button onClick={() => deleteUser(u.id)}>❌</button>
        </div>
      ))}
    </>
  );
};

export default Users;
