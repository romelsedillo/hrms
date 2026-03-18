import { create } from "zustand"
import { useRouter } from "next/navigation"

type AuthStore = {
  user: string | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  login: (email, password) => {
    if (email === "admin@hrms.com" && password === "admin123") {
      set({ user: email })
      return true
    }
    return false
  },
  logout: () => set({ user: null }),
}))
