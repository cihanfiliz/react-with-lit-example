import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import "./components/user-card";
import { createComponent } from "@lit/react";
import { UserCard as UserCardWC } from "./components/user-card";

const users = [
  {
    id: 1,
    name: "Ali Veli",
    email: "ali.veli@react-projesi.com",
    avatar: "https://placehold.co/100x100/1D4ED8/FFFFFF?text=A",
    role: "Frontend Developer",
  },
  {
    id: 2,
    name: "Zeynep Kaya",
    email: "zeynep.kaya@react-projesi.com",
    avatar: "https://placehold.co/100x100/BE185D/FFFFFF?text=Z",
    role: "UI/UX Designer",
  },
];

interface ContactRequestEvent extends CustomEvent {
  detail: {
    name: String;
    email: String;
  };
}

function App() {
  const [message, setMessage] = useState("Click a button to see a message.");
  //a ref for the container where we will listen for events.
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    const handleContact = (event: Event) => {
      const customEvent = event as ContactRequestEvent;
      const { name, email } = customEvent.detail;
      setMessage(`Contact request from ${name} (${email}) has been received!`);
    };

    return () => {
      if (container) {
        container.addEventListener("contact-request", handleContact);
      }
    };
  }, []); //the empty array ensures this effect runs only once.

  const UserCard = createComponent({
    react: React,
    tagName: "user-card",
    elementClass: UserCardWC,
  });

  return (
    <div className="App">
      <header className="App-header">
        <h1>Lit Components in React APP</h1>
        <p className="message-box">{message}</p>
        <div className="card-container" ref={containerRef}>
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              email={user.email}
              avatar={user.avatar}
            >
              {/* This content will be placed in component's <slot> */}
              <p title={"Role: " + user.role}>Role: {user.role}</p>
            </UserCard>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
