import { ReactNode, useState } from 'react'
import FinanceSidebar from '../components/FinanceSidebar'
import PlatformSwitcher from '../components/PlatformSwitcher'
import '../components/Layout.css'

interface FinanceLayoutProps {
  children: ReactNode
}

const FinanceLayout = ({ children }: FinanceLayoutProps) => {
  const [showPlatforms, setShowPlatforms] = useState(false)

  return (
    <div className="layout">
      <FinanceSidebar onLogoClick={() => setShowPlatforms(true)} />
      <main className="main-content">
        {children}
      </main>
      {showPlatforms && (
        <PlatformSwitcher onClose={() => setShowPlatforms(false)} />
      )}
    </div>
  )
}

export default FinanceLayout



