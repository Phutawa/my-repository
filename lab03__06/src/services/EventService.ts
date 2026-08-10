import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export default {
  getEvents(perPage: number, page: number) {
    return apiClient.get('/db.json').then((response) => {
      const allEvents = response.data.events
      const startIndex = (page - 1) * perPage
      const endIndex = startIndex + perPage
      const paginatedEvents = allEvents.slice(startIndex, endIndex)
      return {
        data: paginatedEvents,
        headers: {
          'x-total-count': String(allEvents.length)
        }
      }
    })
  },
  getEvent(id: number | string) {
    return apiClient.get('/db.json').then((response) => {
      const event = response.data.events.find((e: any) => e.id === Number(id))
      if (!event) {
        throw { response: { status: 404 } }
      }
      return { data: event }
    })
  },
}
