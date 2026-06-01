"use client";

import { useState } from "react";
import UserCard from "./UserCard";

export default function UserList({ users }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid gray",
          borderRadius: "5px",
        }}
      />

      {filteredUsers.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (
        filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
          />
        ))
      )}
    </div>
  );
}