import { useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Githa", age: 22, city: "Hyderabad" },
    { id: 2, name: "Abhi", age: 25, city: "Vizag" },
    { id: 3, name: "Arjun", age: 30, city: "Tirupathi" },
    { id: 4, name: "Radha", age: 26, city: "Tamil Nadu" },
  ]);

  function deleteDetails(index) {
    let newUsers = [...users];
    newUsers.splice(index, 1);
    setUsers(newUsers);
  }

  return (
    <div>
      <h1>User Details</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => {
            return (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.city}</td>
                <td>
                  <button onClick={() => deleteDetails(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;