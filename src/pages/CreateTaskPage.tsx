import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { 
  X, MoreHorizontal, Bold, Italic, List, 
  Link as LinkIcon, Plus, Delete, Paperclip, 
  UploadCloud, Calendar, Check, ChevronDown
} from 'lucide-react'
import './CreateTaskPage.css'

const CreateTaskPage = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [subtasks, setSubtasks] = useState([
    { id: '1', text: 'Préparer les maquettes Figma', completed: false },
    { id: '2', text: 'Réviser le brief créatif', completed: false },
  ])
  const [newSubtask, setNewSubtask] = useState('')
  const [priority, setPriority] = useState('Haute')
  const [dueDate, setDueDate] = useState('2023-11-24')
  const [tags, setTags] = useState([
    { id: '1', name: 'Design', color: '#8b5cf6', bgColor: '#4c1d95', textColor: '#c4b5fd' },
    { id: '2', name: 'Urgent', color: '#ec4899', bgColor: '#831843', textColor: '#fbcfe8' },
  ])

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      setSubtasks([...subtasks, { id: Date.now().toString(), text: newSubtask, completed: false }])
      setNewSubtask('')
    }
  }

  const handleToggleSubtask = (id: string) => {
    setSubtasks(subtasks.map(st => st.id === id ? { ...st, completed: !st.completed } : st))
  }

  const handleDeleteSubtask = (id: string) => {
    setSubtasks(subtasks.filter(st => st.id !== id))
  }

  const handleDeleteTag = (id: string) => {
    setTags(tags.filter(t => t.id !== id))
  }

  const completedCount = subtasks.filter(st => st.completed).length

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <Layout>
      <div className="create-task-wrapper">
        <div className="create-task-modal">
          <header className="task-header">
            <div className="header-content">
              <div className="header-title-section">
                <h1>Créer une Nouvelle Tâche</h1>
                <span className="draft-badge">Brouillon</span>
              </div>
              <p className="header-subtitle">
                Dans le projet: 
                <button className="project-select-btn">
                  Marketing Q3
                  <ChevronDown size={16} />
                </button>
              </p>
            </div>
            <div className="header-buttons">
              <button className="header-icon-btn">
                <MoreHorizontal size={20} />
              </button>
              <button className="header-icon-btn" onClick={() => navigate('/dashboard')}>
                <X size={20} />
              </button>
            </div>
          </header>

          <div className="task-body">
            <div className="task-main-column">
              <div className="title-input-wrapper">
                <input
                  type="text"
                  placeholder="Titre de la tâche..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="task-title-input"
                  autoFocus
                />
              </div>

              <div className="description-wrapper">
                <div className="section-title">
                  <span className="section-icon">¶</span>
                  <h3>Description</h3>
                </div>
                <div className="description-box">
                  <div className="editor-toolbar">
                    <button className="toolbar-button">
                      <Bold size={18} />
                    </button>
                    <button className="toolbar-button">
                      <Italic size={18} />
                    </button>
                    <button className="toolbar-button">
                      <List size={18} />
                    </button>
                    <div className="toolbar-separator"></div>
                    <button className="toolbar-button">
                      <LinkIcon size={18} />
                    </button>
                  </div>
                  <textarea
                    placeholder="Ajouter une description détaillée..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="description-textarea"
                  />
                </div>
              </div>

              <div className="checklist-wrapper">
                <div className="checklist-header">
                  <div className="section-title">
                    <span className="section-icon">✓</span>
                    <h3>Sous-tâches</h3>
                  </div>
                  <span className="checklist-progress">{completedCount}/{subtasks.length} complétées</span>
                </div>
                <div className="checklist-container">
                  {subtasks.map((subtask) => (
                    <div key={subtask.id} className="checklist-row">
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        onChange={() => handleToggleSubtask(subtask.id)}
                        className="checklist-checkbox"
                      />
                      <input
                        type="text"
                        value={subtask.text}
                        onChange={(e) => setSubtasks(subtasks.map(st => st.id === subtask.id ? { ...st, text: e.target.value } : st))}
                        className="checklist-text-input"
                      />
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteSubtask(subtask.id)}
                      >
                        <Delete size={18} />
                      </button>
                    </div>
                  ))}
                  <div className="checklist-row new-row">
                    <Plus size={20} className="add-subtask-icon" />
                    <input
                      type="text"
                      placeholder="Ajouter un élément..."
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddSubtask()}
                      className="checklist-text-input new-input"
                    />
                  </div>
                </div>
              </div>

              <div className="attachments-wrapper">
                <div className="section-title">
                  <Paperclip size={18} />
                  <h3>Pièces jointes</h3>
                </div>
                <div className="attachment-zone">
                  <div className="upload-icon-circle">
                    <UploadCloud size={24} />
                  </div>
                  <div className="upload-text">
                    <p>Glisser-déposer ou <span className="browse-text">parcourir</span></p>
                    <p className="upload-hint">PNG, JPG, PDF jusqu'à 10MB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="task-sidebar-column">
              <div className="sidebar-block">
                <h3 className="sidebar-label">Assigné à</h3>
                <div className="assignees-container">
                  <div className="avatar-group">
                    <div className="user-avatar" style={{ backgroundImage: 'url(https://via.placeholder.com/36)' }}></div>
                    <div className="user-avatar" style={{ backgroundImage: 'url(https://via.placeholder.com/36)' }}></div>
                  </div>
                  <button className="add-user-btn">
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div className="sidebar-block">
                <h3 className="sidebar-label">Priorité</h3>
                <button className="priority-button">
                  <div className="priority-content">
                    <span className="priority-dot high"></span>
                    <span className="priority-text">{priority}</span>
                  </div>
                  <ChevronDown size={20} />
                </button>
              </div>

              <div className="sidebar-block">
                <h3 className="sidebar-label">Échéance</h3>
                <div className="date-picker-wrapper">
                  <Calendar size={20} className="calendar-icon" />
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="date-picker-input"
                  />
                </div>
              </div>

              <div className="sidebar-block">
                <h3 className="sidebar-label">Étiquettes</h3>
                <div className="tags-wrapper">
                  {tags.map((tag) => (
                    <span key={tag.id} className="tag-badge" style={{ 
                      backgroundColor: `${tag.bgColor}40`,
                      borderColor: tag.color,
                      color: tag.textColor
                    }}>
                      <span className="tag-dot" style={{ backgroundColor: tag.color }}></span>
                      {tag.name}
                      <button 
                        className="tag-close-btn"
                        onClick={() => handleDeleteTag(tag.id)}
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  <button className="add-tag-button">
                    <Plus size={14} />
                    Ajouter
                  </button>
                </div>
              </div>

              <div className="sidebar-meta">
                <div className="meta-row">
                  <span className="meta-label">Créé par</span>
                  <div className="creator-badge">
                    <div className="creator-avatar-small" style={{ backgroundImage: 'url(https://via.placeholder.com/20)' }}></div>
                    <span className="creator-name">Vous</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="task-footer">
            <div className="footer-left">
              <span className="keyboard-hint">
                Appuyez sur <kbd>⌘ + Enter</kbd> pour créer
              </span>
            </div>
            <div className="footer-right">
              <button className="cancel-button" onClick={() => navigate('/dashboard')}>
                Annuler
              </button>
              <button className="create-button" onClick={handleSubmit}>
                <Check size={20} />
                Créer la Tâche
              </button>
            </div>
          </footer>
        </div>
      </div>
    </Layout>
  )
}

export default CreateTaskPage
