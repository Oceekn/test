import { useLocation, useNavigate } from 'react-router-dom'
import './PlatformSwitcher.css'

interface PlatformSwitcherProps {
  onClose: () => void
}

const PlatformSwitcher = ({ onClose }: PlatformSwitcherProps) => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleGo = (path: string) => {
    if (location.pathname !== path) {
      navigate(path)
    }
    onClose()
  }

  const items = [
    {
      key: 'workspace',
      label: 'Workspace',
      description: 'Projects, messages, calendar…',
      path: '/dashboard',
    },
    {
      key: 'finance',
      label: 'Finance',
      description: 'Budgets, transactions, reports',
      path: '/finance',
    },
    {
      key: 'management',
      label: 'Management',
      description: 'Tasks, team, files, contacts',
      path: '/management',
    },
  ]

  return (
    <div className="platform-switcher-backdrop" onClick={onClose}>
      <div
        className="platform-switcher-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="platform-switcher-header">
          <div className="platform-switcher-logo">A</div>
          <div>
            <h2>Allora</h2>
            <p>Choisissez votre plateforme</p>
          </div>
        </div>
        <div className="platform-switcher-list">
          {items.map((item) => {
            const isActive = location.pathname.startsWith(item.path)
            return (
              <button
                key={item.key}
                className={`platform-switcher-item ${
                  isActive ? 'active' : ''
                }`}
                onClick={() => handleGo(item.path)}
              >
                <div className="platform-switcher-item-main">
                  <span className="platform-switcher-item-label">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="platform-switcher-badge">Actif</span>
                  )}
                </div>
                <span className="platform-switcher-item-desc">
                  {item.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default PlatformSwitcher



