// Shape of the data returned by the back-end
export type Priority = 'low' | 'medium' | 'high'

export interface Task {
  id: number
  title: string
  priority: Priority
  done: boolean
}

export interface Stats {
  total: number
  done: number
  pending: number
  byPriority: Record<Priority, number>
}

// Address of the back-end API (Express server)
const BASE_URL = 'http://127.0.0.1:3000/api'

// Generic helper: sends a request and returns the JSON answer.
// It throws a readable error if the server is unreachable or answers with an error.
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(BASE_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Cannot reach the server. Is the back-end running?')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.error || 'Request failed')
  }
  return data as T
}

// One function per API route
export const api = {
  getTasks: () => request<Task[]>('/tasks'),
  getTask: (id: number) => request<Task>(`/tasks/${id}`),
  getStats: () => request<Stats>('/stats'),
  createTask: (task: { title: string; priority: Priority }) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id: number, changes: Partial<Omit<Task, 'id'>>) =>
    request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(changes) }),
  deleteTask: (id: number) => request<Task>(`/tasks/${id}`, { method: 'DELETE' }),
}