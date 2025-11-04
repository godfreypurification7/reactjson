import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const getAllUsers = async () => {
    // try {
    const response = await axios.get("http://localhost:3001/users")
    setUsers(response.data);
    // } catch (error) {
    //   console.error("Error fetching users:", error);
    // }
  };
  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div>
      {users.map((user) => {
        return (
          <article key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </article>
        );
      })}

    </div>
  );
}

export default App;

// https://www.youtube.com/watch?v=AvXiwzRyA1o&list=PLgH5QX0i9K3rGtitufynBKMy5gAFpa1y8&index=68
