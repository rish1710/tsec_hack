"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "student" | "teacher"
  phone?: string
  avatar?: string
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
  updateUserPhoto: (photoBase64: string) => void
  login: (email: string, password: string, role: "student" | "teacher", name?: string) => Promise<boolean>
  signup: (firstName: string, lastName: string, email: string, password: string, role: "student" | "teacher") => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("murph_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: "student" | "teacher", name?: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))

    // Check localStorage for registered users first
    const registeredUsersStr = localStorage.getItem("murph_registered_users")
    const registeredUsers = registeredUsersStr ? JSON.parse(registeredUsersStr) : []

    const matchedUser = registeredUsers.find((u: any) => u.email === email && u.role === role)

    const newUser: User = {
      id: matchedUser?.id || Math.random().toString(36).substr(2, 9),
      email: matchedUser?.email || email,
      firstName: matchedUser?.firstName || name || email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      lastName: matchedUser?.lastName || "",
      role,
      avatar: matchedUser?.avatar
    }

    setUser(newUser)
    localStorage.setItem("murph_user", JSON.stringify(newUser))
    return true
  }

  const signup = async (firstName: string, lastName: string, email: string, password: string, role: "student" | "teacher"): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800))

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName,
      lastName,
      role
    }

    // Persist to "database"
    const registeredUsersStr = localStorage.getItem("murph_registered_users")
    const registeredUsers = registeredUsersStr ? JSON.parse(registeredUsersStr) : []
    registeredUsers.push({ ...newUser, password })
    localStorage.setItem("murph_registered_users", JSON.stringify(registeredUsers))

    setUser(newUser)
    localStorage.setItem("murph_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("murph_user")
  }

  const updateUserPhoto = (photoBase64: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        avatar: photoBase64,
      }
      setUser(updatedUser)
      localStorage.setItem("murph_user", JSON.stringify(updatedUser))

      // Also update in registered users
      const registeredUsersStr = localStorage.getItem("murph_registered_users")
      if (registeredUsersStr) {
        const registeredUsers = JSON.parse(registeredUsersStr)
        const userIndex = registeredUsers.findIndex((u: any) => u.id === user.id)
        if (userIndex !== -1) {
          registeredUsers[userIndex].avatar = photoBase64
          localStorage.setItem("murph_registered_users", JSON.stringify(registeredUsers))
        }
      }
    }
  }

  return (
    <UserContext.Provider value={{ user, setUser, updateUserPhoto, login, signup, logout, isLoading }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
