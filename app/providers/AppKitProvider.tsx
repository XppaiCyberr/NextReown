'use client'

import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { base, mainnet } from '@reown/appkit/networks'
import type { ReactNode } from 'react'

const projectId = process.env.NEXT_PUBLIC_PROJECT_ID
const isValidProjectId =
  projectId && projectId !== 'YOUR_PROJECT_ID'

if (isValidProjectId) {
  const metadata = {
    name: 'Gnomecam',
    description: 'Gnomecam dApp',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://localhost:3000',
    icons: ['https://avatars.githubusercontent.com/u/37784886'],
  }

  createAppKit({
    adapters: [new EthersAdapter()],
    metadata,
    networks: [base, mainnet],
    defaultNetwork: base,
    projectId,
    features: {
      analytics: true,
    },
  })
}

export function AppKitProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}
