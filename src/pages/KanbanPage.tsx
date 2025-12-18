import { useState } from 'react'
import Layout from '../components/Layout'
import { 
  Search, Bell, User, Settings, Folder, MessageSquare, Calendar,
  ViewKanban, Plus, MoreHorizontal, Share2, Filter, LayoutTemplate,
  ChevronDown, Flag, Tag as TagIcon, X, Check
} from 'lucide-react'
import './KanbanPage.css'

const KanbanPage = () => {
  const [viewMode, setViewMode] = useState<'board' | 'list' | 'timeline'>('board')

  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      count: 5,
      color: 'gray',
      tasks: [
        {
          id: '1',
          title: 'Q3 Marketing Strategy',
          description: 'Finalize the budget allocation and channel distribution for the upcoming quarter.',
          priority: 'High',
          priorityColor: 'red',
          labels: ['Strategy', 'Q3'],
          dueDate: 'Today',
          comments: 3,
          assignees: ['https://via.placeholder.com/24']
        },
        {
          id: '2',
          title: 'Update Homepage Hero',
          priority: 'Medium',
          priorityColor: 'yellow',
          image: 'https://via.placeholder.com/400x96',
          dueDate: 'Oct 24',
          attachments: 1,
          assignees: ['JD']
        }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      count: 2,
      color: 'blue',
      tasks: [
        {
          id: '3',
          title: 'API Integration',
          priority: 'Critical',
          priorityColor: 'purple',
          progress: 60,
          labels: ['Dev'],
          dueDate: 'Oct 28',
          subtasks: '3/5',
          assignees: ['https://via.placeholder.com/24', 'https://via.placeholder.com/24']
        }
      ]
    },
    {
      id: 'in-review',
      title: 'In Review',
      count: 1,
      color: 'yellow',
      tasks: [
        {
          id: '4',
          title: 'Client Presentation Deck',
          priority: 'Low',
          priorityColor: 'green',
          attachment: {
            name: 'Q3_Review.pdf',
            size: '2.4 MB',
            type: 'pdf'
          },
          dueDate: 'Oct 30',
          assignees: ['MK']
        }
      ]
    },
    {
      id: 'done',
      title: 'Done',
      count: 14,
      color: 'green',
      tasks: [
        {
          id: '5',
          title: 'Fix Login Bug on Safari',
          priority: 'Done',
          priorityColor: 'gray',
          completed: true,
          dueDate: 'Oct 20',
          assignees: ['https://via.placeholder.com/24']
        }
      ]
    }
  ]

  return (
    <Layout>
      <div className="kanban-page">
        <header className="kanban-header">
          <div className="header-top">
            <div className="breadcrumb">
              <a href="#" className="breadcrumb-link">Projects</a>
              <span className="breadcrumb-separator">/</span>
              <a href="#" className="breadcrumb-link">Marketing</a>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">Q3 Campaign</span>
            </div>
            <div className="header-actions">
              <div className="search-box">
                <Search size={18} />
                <input type="text" placeholder="Search tasks..." />
              </div>
              <button className="header-icon-btn notifications">
                <Bell size={18} />
                <span className="notification-badge"></span>
              </button>
              <div className="user-avatar-header" style={{ backgroundImage: 'url(https://via.placeholder.com/36)' }}></div>
            </div>
          </div>
          <div className="header-bottom">
            <div className="project-title-section">
              <div className="project-icon">
                <span className="material-symbols-outlined filled-icon">view_kanban</span>
              </div>
              <h2>Marketing Campaign 2024</h2>
            </div>
            <div className="header-controls">
              <div className="view-toggle">
                <button 
                  className={viewMode === 'board' ? 'active' : ''}
                  onClick={() => setViewMode('board')}
                >
                  Board
                </button>
                <button 
                  className={viewMode === 'list' ? 'active' : ''}
                  onClick={() => setViewMode('list')}
                >
                  List
                </button>
                <button 
                  className={viewMode === 'timeline' ? 'active' : ''}
                  onClick={() => setViewMode('timeline')}
                >
                  Timeline
                </button>
              </div>
              <div className="divider"></div>
              <button className="control-btn">
                <LayoutTemplate size={18} />
                Templates
              </button>
              <button className="control-btn">
                <Filter size={18} />
                Filter
              </button>
              <button className="control-btn primary">
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>
          <div className="filters-bar">
            <button className="filter-btn">
              <User size={16} />
              Assignee
              <ChevronDown size={16} />
            </button>
            <button className="filter-btn">
              <Flag size={16} />
              Priority
              <ChevronDown size={16} />
            </button>
            <button className="filter-btn">
              <TagIcon size={16} />
              Label
              <ChevronDown size={16} />
            </button>
            <button className="filter-clear">Clear all</button>
          </div>
        </header>

        <div className="kanban-board">
          <div className="columns-container">
            {columns.map((column) => (
              <div key={column.id} className="kanban-column">
                <div className="column-header">
                  <div className="column-title-group">
                    <span className={`column-count ${column.color}`}>{column.count}</span>
                    <h3 className="column-title">{column.title}</h3>
                  </div>
                  <div className="column-actions">
                    <button className="column-action-btn">
                      <Plus size={18} />
                    </button>
                    <button className="column-action-btn">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </div>
                <div className="column-content">
                  {column.tasks.map((task) => (
                    <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
                      <div className="task-header">
                        <span className={`priority-badge ${task.priorityColor}`}>
                          {task.priority} Priority
                        </span>
                        <button className="task-menu-btn">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>
                      <h4 className="task-title">{task.title}</h4>
                      {task.description && (
                        <p className="task-description">{task.description}</p>
                      )}
                      {task.image && (
                        <div className="task-image" style={{ backgroundImage: `url(${task.image})` }}></div>
                      )}
                      {task.progress !== undefined && (
                        <div className="task-progress">
                          <div className="progress-header">
                            <span>Progress</span>
                            <span>{task.progress}%</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${task.progress}%` }}></div>
                          </div>
                        </div>
                      )}
                      {task.attachment && (
                        <div className="task-attachment">
                          <div className="attachment-icon pdf">
                            <span className="material-symbols-outlined">picture_as_pdf</span>
                          </div>
                          <div className="attachment-info">
                            <span className="attachment-name">{task.attachment.name}</span>
                            <span className="attachment-size">{task.attachment.size}</span>
                          </div>
                        </div>
                      )}
                      {task.labels && task.labels.length > 0 && (
                        <div className="task-labels">
                          {task.labels.map((label, idx) => (
                            <span key={idx} className={`task-label ${label.toLowerCase()}`}>
                              {label}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="task-footer">
                        <div className="task-meta">
                          {task.dueDate && (
                            <div className={`meta-item ${task.dueDate === 'Today' ? 'urgent' : ''}`}>
                              <span className="material-symbols-outlined">calendar_today</span>
                              <span>{task.dueDate}</span>
                            </div>
                          )}
                          {task.comments && (
                            <div className="meta-item">
                              <span className="material-symbols-outlined">chat_bubble</span>
                              <span>{task.comments}</span>
                            </div>
                          )}
                          {task.attachments && (
                            <div className="meta-item">
                              <span className="material-symbols-outlined">attachment</span>
                              <span>{task.attachments}</span>
                            </div>
                          )}
                          {task.subtasks && (
                            <div className="meta-item primary">
                              <span className="material-symbols-outlined">check_box</span>
                              <span>{task.subtasks}</span>
                            </div>
                          )}
                        </div>
                        <div className="task-assignees">
                          {task.assignees.map((assignee, idx) => (
                            assignee.startsWith('http') ? (
                              <img key={idx} src={assignee} alt="Assignee" className="assignee-avatar" />
                            ) : (
                              <div key={idx} className="assignee-initials">{assignee}</div>
                            )
                          ))}
                        </div>
                      </div>
                      {task.completed && (
                        <div className="task-completed-badge">
                          <Check size={16} />
                        </div>
                      )}
                    </div>
                  ))}
                  <button className="new-task-btn">
                    <Plus size={20} />
                    <span>New Task</span>
                  </button>
                </div>
              </div>
            ))}
            <div className="add-column-btn-wrapper">
              <button className="add-column-btn">
                <Plus size={20} />
                <span>Add Column</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default KanbanPage
