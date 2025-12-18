import { useState } from 'react'
import Layout from '../components/Layout'
import CreateNewModal from '../components/CreateNewModal'
import { 
  Search, Bell, FolderKanban, CheckSquare, Calendar, AlertTriangle,
  ChevronDown, Plus, ExternalLink, MoreVertical, FileText, Brush, Smartphone, TrendingUp
} from 'lucide-react'
import './DashboardPage.css'

const DashboardPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false)

  const summaryCards = [
    { 
      label: 'Active Projects', 
      value: '12', 
      change: '+2 this week',
      changeColor: 'green',
      icon: FolderKanban, 
    },
    { 
      label: 'Pending Tasks', 
      value: '28', 
      change: '-4 from yesterday',
      changeColor: 'gray',
      icon: CheckSquare, 
    },
    { 
      label: 'Upcoming Events', 
      value: '4', 
      change: 'Today',
      changeColor: null,
      icon: Calendar, 
    },
    { 
      label: 'At Risk', 
      value: '1', 
      change: 'Needs attention',
      changeColor: 'red',
      icon: AlertTriangle, 
    },
  ]

  const projects = [
    { 
      name: 'Website Redesign', 
      due: 'Due in 2 days',
      progress: 80, 
      icon: Brush,
      color: '#6819e6',
      status: 'on-time'
    },
    { 
      name: 'Mobile App Launch', 
      due: 'Due in 1 week',
      progress: 45, 
      icon: Smartphone,
      color: '#0bda6f',
      status: 'on-time'
    },
    { 
      name: 'Q4 Analytics Report', 
      due: 'Overdue by 1 day',
      progress: 10, 
      icon: TrendingUp,
      color: '#EF4444',
      status: 'overdue'
    },
  ]

  const tasks = [
    { 
      title: 'Review Q3 Financials', 
      project: 'Finance Project',
      due: 'Today',
      priority: 'HIGH',
      completed: false 
    },
    { 
      title: 'Update Brand Assets', 
      project: 'Marketing',
      due: 'Tomorrow',
      priority: 'MEDIUM',
      completed: false 
    },
    { 
      title: 'Team Meeting Notes', 
      project: 'Internal',
      due: 'Yesterday',
      priority: 'DONE',
      completed: true 
    },
  ]

  const schedule = [
    { 
      time: '10:00',
      period: 'AM',
      title: 'Sprint Planning', 
      location: 'Conference Room A',
      participants: 2,
      color: 'var(--purple-primary)'
    },
    { 
      time: '02:30',
      period: 'PM',
      title: 'Client Sync: Google', 
      location: 'Google Meet',
      participants: null,
      color: 'var(--green)'
    },
    { 
      time: '04:00',
      period: 'PM',
      title: 'Design Review', 
      location: 'Huddle',
      participants: null,
      color: 'var(--text-secondary)'
    },
  ]

  const activities = [
    { 
      user: 'Sarah Johnson', 
      avatar: 'SJ',
      time: '2m',
      action: 'mentioned you in',
      item: '#design-systems',
      type: 'mention',
      online: true
    },
    { 
      user: 'Mike Chen', 
      avatar: 'MC',
      time: '1h',
      action: 'uploaded 3 files to',
      item: 'Website Redesign',
      files: ['homepage.fig'],
      type: 'upload'
    },
    { 
      user: 'System', 
      avatar: 'SYS',
      time: '3h',
      action: 'Weekly report is ready for view.',
      item: null,
      type: 'system'
    },
  ]

  const calendarDays = [
    { day: 'M', date: 23, activity: 'low' },
    { day: 'T', date: 24, activity: 'high', current: true },
    { day: 'W', date: 25, activity: 'normal' },
    { day: 'T', date: 26, activity: 'mixed' },
    { day: 'F', date: 27, activity: 'low' },
    { day: 'S', date: 28, activity: null },
    { day: 'S', date: 29, activity: null },
  ]

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-header-bar">
          <div className="header-left">
            <h1>Dashboard</h1>
            <div className="search-bar">
              <Search size={18} />
              <input type="text" placeholder="Search projects, tasks, or messages..." />
            </div>
          </div>
          <div className="header-actions">
            <button className="create-new-btn" onClick={() => setShowCreateModal(true)}>
              <Plus size={18} />
              Create New
            </button>
            <button className="notifications-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
          </div>
        </div>

        <div className="dashboard-content-wrapper">
          <div className="dashboard-content">
            <div className="greeting-section">
              <div className="greeting-left">
                <h2>Good morning, Alex</h2>
                <p>Here's what's happening in your workspace today.</p>
              </div>
              <div className="greeting-right">
                <div className="date-info">
                  <h3>Tuesday, Oct 24</h3>
                  <p>3 deadlines remaining</p>
                </div>
              </div>
            </div>

            <div className="summary-cards">
              {summaryCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <div key={index} className={`summary-card ${card.label === 'At Risk' ? 'at-risk' : ''}`}>
                    <div className="card-header">
                      <p className="card-label">{card.label}</p>
                      <Icon size={20} className="card-icon" />
                    </div>
                    <div className="card-value-row">
                      <p className="card-value">{card.value}</p>
                      {card.change && (
                        <span className={`card-change ${card.changeColor || ''}`}>{card.change}</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="content-grid">
              <div className="main-column">
                <div className="project-status-section">
                  <div className="section-header">
                    <h3>Project Status</h3>
                    <a href="#" className="view-all-link">View All</a>
                  </div>
                  <div className="projects-list">
                    {projects.map((project, index) => {
                      const ProjectIcon = project.icon
                      return (
                        <div key={index} className="project-item">
                          <div className="project-header-row">
                            <div className="project-info">
                              <div className="project-icon-wrapper" style={{ background: `${project.color}20`, color: project.color }}>
                                <ProjectIcon size={16} />
                              </div>
                              <div>
                                <p className="project-name">{project.name}</p>
                                <p className={`project-due ${project.status}`}>{project.due}</p>
                              </div>
                            </div>
                            <span className="project-progress-value">{project.progress}%</span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ 
                                width: `${project.progress}%`, 
                                backgroundColor: project.color,
                                height: '8px',
                                display: 'block'
                              }}
                            ></div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="tasks-section">
                  <div className="section-header">
                    <h3>My Active Tasks</h3>
                    <div className="section-actions">
                      <button className="icon-button">
                        <ChevronDown size={16} />
                      </button>
                      <button className="icon-button">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="tasks-list">
                    {tasks.map((task, index) => (
                      <div key={index} className={`task-item ${task.completed ? 'completed' : ''}`}>
                        <div className="task-checkbox">
                          {task.completed ? (
                            <CheckSquare size={20} className="checkbox-icon checked" />
                          ) : (
                            <div className="checkbox-unchecked"></div>
                          )}
                        </div>
                        <div className="task-content">
                          <p className="task-title">{task.title}</p>
                          <p className="task-meta">
                            {task.project} • {task.due}
                          </p>
                        </div>
                        <div className={`task-priority-badge ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="right-sidebar">
                <div className="sidebar-section">
                  <div className="section-header">
                    <h3>Weekly Calendar</h3>
                    <button className="icon-button">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                  <div className="calendar-widget">
                    <div className="calendar-header-row">
                      <span className="calendar-month">October 23 - 29</span>
                      <div className="calendar-nav">
                        <button className="calendar-nav-btn">
                          <ChevronDown size={16} style={{ transform: 'rotate(90deg)' }} />
                        </button>
                        <button className="calendar-nav-btn">
                          <ChevronDown size={16} style={{ transform: 'rotate(-90deg)' }} />
                        </button>
                      </div>
                    </div>
                    <div className="calendar-grid">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                        <div key={index} className="calendar-day-label">{day}</div>
                      ))}
                      {calendarDays.map((day, index) => (
                        <div key={index} className={`calendar-day ${day.current ? 'current' : ''} ${!day.activity ? 'inactive' : ''}`}>
                          <span className="day-number">{day.date}</span>
                          {day.activity && (
                            <div className="activity-indicators">
                              {day.activity === 'high' && (
                                <>
                                  <div className="activity-dot high"></div>
                                  <div className="activity-dot high secondary"></div>
                                </>
                              )}
                              {day.activity === 'normal' && (
                                <div className="activity-dot normal"></div>
                              )}
                              {day.activity === 'low' && (
                                <div className="activity-dot low"></div>
                              )}
                              {day.activity === 'mixed' && (
                                <>
                                  <div className="activity-dot high"></div>
                                  <div className="activity-dot low"></div>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="calendar-legend">
                      <div className="legend-item">
                        <div className="legend-dot high"></div>
                        <span>High</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-dot normal"></div>
                        <span>Normal</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-dot low"></div>
                        <span>Low</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sidebar-section">
                  <div className="section-header">
                    <h3>Schedule</h3>
                    <Calendar size={16} />
                  </div>
                  <div className="schedule-list">
                    {schedule.map((item, index) => (
                      <div key={index} className="schedule-item">
                        <div className="schedule-time-col">
                          <p className="schedule-time">{item.time}</p>
                          <p className="schedule-period">{item.period}</p>
                        </div>
                        <div className="schedule-line"></div>
                        <div className="schedule-content" style={{ borderLeftColor: item.color }}>
                          <p className="schedule-title">{item.title}</p>
                          <p className="schedule-location">{item.location}</p>
                          {item.participants && (
                            <div className="schedule-participants">
                              <div className="participant-avatar"></div>
                              <div className="participant-avatar"></div>
                              <div className="participant-count">+{item.participants}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="sidebar-section">
                  <div className="section-header">
                    <h3>Recent Activity</h3>
                    <button className="icon-button">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                  <div className="activities-list">
                    {activities.map((activity, index) => (
                      <div key={index} className="activity-item">
                        <div className="activity-avatar-wrapper">
                          <div className="activity-avatar" style={{ 
                            background: activity.type === 'system' ? 'var(--purple-primary)' : 'var(--green)'
                          }}>
                            {activity.avatar}
                          </div>
                          {activity.online && (
                            <div className="online-indicator"></div>
                          )}
                        </div>
                        <div className="activity-content">
                          <div className="activity-header">
                            <p className="activity-user">{activity.user}</p>
                            <p className="activity-time">{activity.time}</p>
                          </div>
                          <p className="activity-text">
                            {activity.action}
                            {activity.item && (
                              <span className="activity-item-link">{activity.item}</span>
                            )}
                          </p>
                          {activity.files && (
                            <div className="activity-file">
                              <FileText size={12} />
                              {activity.files[0]}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showCreateModal && <CreateNewModal onClose={() => setShowCreateModal(false)} />}
      </div>
    </Layout>
  )
}

export default DashboardPage
