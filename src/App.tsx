import React, { useState } from "react";
import "./App.css";
import "./components/user-card";
import { createComponent } from "@lit/react";
import { UserCard as UserCardWC } from "./components/user-card";

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ali Veli",
      email: "ali.veli@react-projesi.com",
      avatar: "https://placehold.co/100x100/1D4ED8/FFFFFF?text=A",
    },
    {
      id: 2,
      name: "Zeynep Kaya",
      email: "zeynep.kaya@react-projesi.com",
      avatar: "https://placehold.co/100x100/BE185D/FFFFFF?text=Z",
    },
  ]);

  const UserCard = createComponent({
    react: React,
    tagName: "user-card",
    elementClass: UserCardWC,
  });

  return (
    <div>
      <header>
        <h1>Lit Components in React APP</h1>
        <div>
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              email={user.email}
              avatar={user.avatar}
            ></UserCard>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
