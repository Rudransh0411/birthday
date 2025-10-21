"use client"
import { useRouter } from "next/navigation"
import Countdown from "../components/countdown"
import { useEffect, useState } from "react"

export default function CountdownPage() {
  const router = useRouter()
  const [countdownDate, setCountdownDate] = useState(null)

  useEffect(() => {
    // Set countdown to 10 seconds from now when the page loads
    const target = new Date(Date.now() + 10 * 1000) // 10 seconds
    setCountdownDate(target)
  }, [])

  // When countdown finishes → go to Home page
  const handleCountdownComplete = () => {
    router.push("/home")
  }

  // Wait until countdownDate is set
  if (!countdownDate) return null

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-indigo-900 via-purple-900 to-pink-900">
      <Countdown 
        birthdayDate={countdownDate} 
        onComplete={handleCountdownComplete} 
      />
    </div>
  )
}
