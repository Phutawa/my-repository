export interface Event {
  id: number
  category: string
  title: string
  description: string
  location: string
  date: string
  time: string
  petsAllowed: boolean
  organizer: string
}

export interface User {
  id: number
  name: string
  email: string
  address?: {
    street: string
    suite: string
    city: string
    zipcode: string
  }
  phone?: string
  company: {
    name: string
  }
}

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface MessageState {
  message: string
}

export interface EventState {
  event: Event | null
}

export interface UserState {
  user: User | null
}
