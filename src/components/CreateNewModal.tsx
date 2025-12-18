import { useNavigate } from 'react-router-dom'
import { X, CheckSquare, FolderKanban, Calendar, User, DollarSign } from 'lucide-react'
import './CreateNewModal.css'

interface CreateNewModalProps {
  onClose: () => void
}

const CreateNewModal = ({ onClose }: CreateNewModalProps) => {
  const navigate = useNavigate()

  const options = [
    {
      icon: CheckSquare,
      title: 'New Task',
      description: 'Create a task with subtasks and assignees',
      path: '/create/task',
      color: 'var(--purple-primary)',
    },
    {
      icon: FolderKanban,
      title: 'New Project',
      description: 'Start a new project with team members',
      path: '/create/project',
      color: 'var(--green)',
    },
    {
      icon: Calendar,
      title: 'New Event',
      description: 'Schedule meetings and deadlines',
      path: '/create/event',
      color: 'var(--orange)',
    },
    {
      icon: User,
      title: 'New Contact',
      description: 'Add a new client or team member',
      path: '/create/contact',
      color: 'var(--pink)',
    },
    {
      icon: DollarSign,
      title: 'New Transaction',
      description: 'Record income or expenses',
      path: '/create/transaction',
      color: 'var(--yellow)',
    },
  ]

  const handleSelect = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="create-new-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New</h2>
          <button className="close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-options">
          {options.map((option, index) => {
            const Icon = option.icon
            return (
              <div
                key={index}
                className="modal-option"
                onClick={() => handleSelect(option.path)}
              >
                <div className="option-icon" style={{ background: `${option.color}20`, color: option.color }}>
                  <Icon size={24} />
                </div>
                <div className="option-content">
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>
                <div className="option-arrow">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M7.5 15L12.5 10L7.5 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CreateNewModal


