import React, {
  useState,
  useEffect
} from "react";

import api from "../api/axios";

const GetUsers = () => {
 interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}
  const [users, setUsers] = useState<User[]>([]);

 
  const getUsers = async () => {

    try {

      const res = await api.get(
        "/users/getusers"
      );

      console.log(res.data);

      setUsers(res.data.data.users);

    } catch (err) {

      console.log(err);

    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>

      <h1>All Users</h1>

      {
        users.map((user) => (
          <div key={user._id}>

            <h2>
              Name: {user.name}
            </h2>

            <h2>
              Email: {user.email}
            </h2>

            <h2>
              Role: {user.role}
            </h2>

          </div>
        ))
      }

    </div>
  );
};

export default GetUsers;