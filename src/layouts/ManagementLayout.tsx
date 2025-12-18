import { ReactNode, useState } from 'react'
import ManagementSidebar from '../components/ManagementSidebar'
import PlatformSwitcher from '../components/PlatformSwitcher'
import '../components/Layout.css'

interface ManagementLayoutProps {
  children: ReactNode
}

const ManagementLayout = ({ children }: ManagementLayoutProps) => {
  const [showPlatforms, setShowPlatforms] = useState(false)

  return (
    <div className="layout">
      <ManagementSidebar onLogoClick={() => setShowPlatforms(true)} />
      <main className="main-content">
        {children}
      </main>
      {showPlatforms && (
        <PlatformSwitcher onClose={() => setShowPlatforms(false)} />
      )}
    </div>
  )
}

export default ManagementLayout



