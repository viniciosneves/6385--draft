const API_URL = 'http://localhost:4242/tasks'

export async function getTasks() {
    const response = await fetch(API_URL)
    if (!response.ok) throw new Error(`Erro ao carregar tarefas: ${response.status}`)
    return response.json()
}

export async function createTask(description) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, completed: false })
    })
    return response.json()
}

export async function updateTask(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    return response.json()
}

export async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
}
