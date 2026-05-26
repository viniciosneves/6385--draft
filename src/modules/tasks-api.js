const API_URL = 'http://localhost:4242/tasks'

export async function getTasks() {
    const response = await fetch(API_URL)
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
