import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks } from "../api/tasks";
import type { Task } from "../api/tasks";

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    setErr(null);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setErr(null);
    try {
      const created = await createTask({ title: title.trim() });
      setTasks((prev) => [created, ...prev]);
      setTitle("");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to create task");
    }
  }

  async function onDelete(id: number) {
    setErr(null);
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to delete task");
    }
  }

  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Tasks</h2>

      <form onSubmit={onCreate} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task title..."
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button type="submit">Add</button>
        <button type="button" onClick={refresh}>
          Refresh
        </button>
      </form>

      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {loading && <p>Loading...</p>}

      {!loading && tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul style={{ paddingLeft: 18 }}>
          {tasks.map((t) => (
            <li key={t.id} style={{ marginBottom: 6 }}>
              <span>{t.title}</span>
              <button
                style={{ marginLeft: 10 }}
                onClick={() => onDelete(t.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
