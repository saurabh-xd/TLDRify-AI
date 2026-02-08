import React from 'react'

export default function Header() {
  return (
    <div className="space-y-2 text-center ">
          <h1 className="md:text-4xl text-3xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100">
            TLDRify
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base">
            Fix grammar or summarize text in seconds.
          </p>
        </div>
  )
}
