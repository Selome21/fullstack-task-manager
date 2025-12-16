const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const BASE_URL = `${API_URL}/tasks`;

export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export type TaskCreate = {
  title: string;
};

export type TaskUpdate = {
  title?: string;
  completed?: boolean;
};

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`Failed to fetch tasks (${res.status})`);
  return res.json();
}

export async function createTask(payload: TaskCreate): Promise<Task> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Failed to create task (${res.status})`);
  return res.json();
}

export async function deleteTask(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Failed to delete task (${res.status})`);
}
