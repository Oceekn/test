import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { LayoutDashboard, FolderKanban, MessageSquare, Calendar, Settings, Plus } from 'lucide-react'
import './Sidebar.css'

interface SidebarProps {
  onLogoClick?: () => void
}

const Sidebar = ({ onLogoClick }: SidebarProps) => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/messages', icon: MessageSquare, label: 'Messages', badge: 3 },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  const handleCreateNew = () => {
    navigate('/dashboard')
  }

  return (
    <div className="sidebar">
      <button
        type="button"
        className="sidebar-header clickable-header"
        onClick={onLogoClick}
      >
        <Logo />
        <span className="workspace-label">Workspace</span>
      </button>
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || 
            (item.path === '/projects' && location.pathname.startsWith('/projects'))
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="nav-badge">{item.badge}</span>
              )}
            </Link>
          )
        })}
      </nav>
      <div className="sidebar-footer">
        <button className="new-project-btn" onClick={() => navigate('/create/project')}>
          <span>New Project</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
