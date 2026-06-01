import UserList from "./UserList";
import UserCard from "./UserCard";

async function getUsers() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function Home() {
  const users = await getUsers();

  return (
    <main style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      <UserList users={users} />
    </main>
  );
}