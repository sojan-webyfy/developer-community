"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const STORAGE_KEY = "webyfy_interest_submitted"

export default function Home() {
  const [submitted, setSubmitted] = useState(false)
  const [count, setCount] = useState(0)

  const fetchCount = async () => {
    const res = await fetch("/api/audience")
    const data = await res.json()
    setCount(data.count)
  }

  const handleYes = async () => {
    await fetch("/api/audience", { method: "POST" })
    localStorage.setItem(STORAGE_KEY, "true")
    setSubmitted(true)
    fetchCount()
  }

  useEffect(() => {
    const alreadySubmitted = localStorage.getItem(STORAGE_KEY)
    if (alreadySubmitted === "true") {
      setSubmitted(true)
    }
    fetchCount()
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-center gap-10 px-6 py-32 text-center bg-white dark:bg-black">
        <Image src="/code.png" alt="Webyfy logo" width={100} height={24} />

        <h1 className="text-4xl font-bold text-black dark:text-white">
          Coming Soon
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400">
          Webyfy Developer Community is building a platform focused on tech
          updates and real-world development knowledge.
        </p>

        <p className="text-sm text-zinc-500">
          {count} developers already interested
        </p>

        {!submitted ? (
          <button
            onClick={handleYes}
            className="h-12 rounded-full bg-black px-8 text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Yes, I’m Interested
          </button>
        ) : (
          <p className="text-green-600 dark:text-green-400 font-medium">
            Thanks for showing interest
          </p>
        )}
      </main>
    </div>
  )
}
