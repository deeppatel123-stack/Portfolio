const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const api = {
  async getProjects() {
    const res = await fetch(`${API_BASE}/projects`)
    if (!res.ok) throw new Error('Failed to fetch projects')
    const data = await res.json()
    if (!data.success) throw new Error(data.message || 'Failed to fetch projects')
    return data.data
  },

  async submitContact({ name, email, message }) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    })
    const data = await res.json()
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Something went wrong.')
    }
    return data
  }
}
