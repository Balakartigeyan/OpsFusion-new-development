import { useState } from 'react'

export default function useAuth() {
  const [user, setUser] = useState<any>(null)
  return { user, setUser }
}
