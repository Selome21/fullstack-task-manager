import { useEffect, useState } from "react";
import { getHealth } from "./api/health";
import Tasks from "./components/Tasks";

export default function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    getHealth()
      .then(() => setStatus("ok"))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: 900 }}>
      <h1 style={{ marginTop: 0 }}>Full-Stack App</h1>
      <p>Backend status: {status}</p>

      <hr style={{ margin: "1rem 0" }} />

      <Tasks />
    </div>
  );
}
