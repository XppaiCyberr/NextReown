'use client'

import { useAppKitAccount, useAppKitProvider } from '@reown/appkit/react'
import { BrowserProvider, formatEther, type Eip1193Provider } from 'ethers'
import { useCallback, useState } from 'react'

function WalletConnectUI() {
  const { address, isConnected } = useAppKitAccount()
  const { walletProvider } = useAppKitProvider('eip155')
  const [balance, setBalance] = useState<string | null>(null)
  const [balanceError, setBalanceError] = useState<string | null>(null)
  const [loadingBalance, setLoadingBalance] = useState(false)

  const handleReadBalance = useCallback(async () => {
    if (!isConnected || !walletProvider || !address) {
      setBalanceError('Wallet not connected')
      return
    }
    setBalanceError(null)
    setBalance(null)
    setLoadingBalance(true)
    try {
      const ethersProvider = new BrowserProvider(walletProvider as Eip1193Provider)
      const bal = await ethersProvider.getBalance(address)
      setBalance(formatEther(bal))
    } catch (err) {
      setBalanceError(err instanceof Error ? err.message : 'Failed to read balance')
    } finally {
      setLoadingBalance(false)
    }
  }, [address, isConnected, walletProvider])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-zinc-50 px-4 py-16 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-md flex-col items-center gap-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Gnomecam
        </h1>
        <p className="text-center text-zinc-600 dark:text-zinc-400">
          Connect your wallet and try a read balance example.
        </p>

        {isConnected && address && (
          <p className="max-w-full truncate text-center text-sm text-zinc-500 dark:text-zinc-400">
            {address.slice(0, 6)}…{address.slice(-4)}
          </p>
        )}

        {isConnected && (
          <div className="flex w-full flex-col gap-3">
            <button
              type="button"
              onClick={handleReadBalance}
              disabled={loadingBalance}
              className="rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {loadingBalance ? 'Loading…' : 'Read balance'}
            </button>
            {balance !== null && (
              <p className="text-center text-zinc-700 dark:text-zinc-300">
                Balance: <strong>{balance} ETH</strong>
              </p>
            )}
            {balanceError && (
              <p className="text-center text-sm text-red-600 dark:text-red-400">
                {balanceError}
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default function Home() {
  return <WalletConnectUI />
}
