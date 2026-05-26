const API_URL = 'http://localhost:4242/tasks'

export async function getTasks() {
    const response = await fetch(API_URL)
    return response.json()
}
