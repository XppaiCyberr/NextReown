'use client'

import {
  AppKitConnectButton,
  AppKitAccountButton,
  useAppKitAccount,
} from '@reown/appkit/react'
import Link from 'next/link'

export function Navbar() {
  const { isConnected } = useAppKitAccount()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:border-zinc-800 dark:bg-zinc-950/95 dark:supports-[backdrop-filter]:bg-zinc-950/80">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Gnomecam
        </Link>
        <div className="flex items-center gap-4">
          {isConnected ? <AppKitAccountButton /> : <AppKitConnectButton />}
        </div>
      </nav>
    </header>
  )
}
