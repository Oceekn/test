import { ReactNode, useState } from 'react'
import Sidebar from './Sidebar'
import PlatformSwitcher from './PlatformSwitcher'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const [showPlatforms, setShowPlatforms] = useState(false)

  return (
    <div className="layout">
      <Sidebar onLogoClick={() => setShowPlatforms(true)} />
      <main className="main-content">
        {children}
      </main>
      {showPlatforms && (
        <PlatformSwitcher onClose={() => setShowPlatforms(false)} />
      )}
    </div>
  )
}

export default Layout

