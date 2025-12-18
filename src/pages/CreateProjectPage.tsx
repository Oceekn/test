import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { X, Calendar, CalendarDays, ChevronDown, CheckCircle, Plus } from 'lucide-react'
import './CreateProjectPage.css'

const CreateProjectPage = () => {
  const navigate = useNavigate()
  const [projectName, setProjectName] = useState('')
  const [description, setDescription] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [selectedTeam, setSelectedTeam] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('standard')
  const [members, setMembers] = useState([
    { id: '1', name: 'Sarah', avatar: 'https://via.placeholder.com/24' },
    { id: '2', name: 'Marc', initials: 'MD' },
  ])

  const templates = [
    {
      id: 'standard',
      name: 'Standard',
      description: 'Colonnes de base: À faire, En cours, Fait',
      icon: 'dashboard',
      color: '#ffffff',
    },
    {
      id: 'agile',
      name: 'Agile',
      description: 'Pour les sprints et le développement',
      icon: 'rocket_launch',
      color: '#a6e3a1',
    },
    {
      id: 'marketing',
      name: 'Marketing',
      description: 'Planification de campagnes et contenu',
      icon: 'campaign',
      color: '#fab387',
    },
    {
      id: 'asso',
      name: 'Asso',
      description: 'Gestion de bénévoles et événements',
      icon: 'volunteer_activism',
      color: '#89b4fa',
    },
  ]

  const handleRemoveMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  const descriptionLength = description.length

  return (
    <Layout>
      <div className="create-project-wrapper">
        <div className="backdrop-blur"></div>
        <div className="create-project-modal">
          <div className="modal-header">
            <div className="header-content">
              <h1>Créer un Nouveau Projet</h1>
              <p>Initialisez votre espace de travail collaboratif pour votre équipe.</p>
            </div>
            <button className="close-header-btn" onClick={() => navigate('/dashboard')}>
              <X size={20} />
            </button>
          </div>

          <div className="modal-content">
            <div className="content-section">
              <div className="form-group">
                <label>Nom du projet</label>
                <input
                  type="text"
                  placeholder="ex: Lancement Marketing Q4"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="project-name-input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <div className="textarea-wrapper">
                  <textarea
                    placeholder="Quel est l'objectif de ce projet ? Décrivez les livrables attendus..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={500}
                    className="description-textarea"
                  />
                  <span className="char-count">{descriptionLength}/500</span>
                </div>
              </div>
            </div>

            <div className="content-section grid-section">
              <div className="form-group">
                <label>Période du projet</label>
                <div className="date-inputs">
                  <div className="date-input-wrapper">
                    <Calendar size={20} className="date-icon" />
                    <input
                      type="text"
                      placeholder="Date de début"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      onFocus={(e) => (e.target.type = 'date')}
                      onBlur={(e) => (e.target.type = 'text')}
                      className="date-input"
                    />
                  </div>
                  <div className="date-input-wrapper">
                    <CalendarDays size={20} className="date-icon" />
                    <input
                      type="text"
                      placeholder="Date de fin"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      onFocus={(e) => (e.target.type = 'date')}
                      onBlur={(e) => (e.target.type = 'text')}
                      className="date-input"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Assigner l'équipe</label>
                <div className="select-wrapper">
                  <select
                    value={selectedTeam}
                    onChange={(e) => setSelectedTeam(e.target.value)}
                    className="team-select"
                  >
                    <option disabled value="">Ajouter des membres...</option>
                    <option value="1">Équipe Design</option>
                    <option value="2">Équipe Dev</option>
                    <option value="3">Sarah Cohen</option>
                    <option value="4">Marc Dubois</option>
                  </select>
                  <ChevronDown size={20} className="select-arrow" />
                </div>
                {members.length > 0 && (
                  <div className="members-preview">
                    {members.map((member) => (
                      <div key={member.id} className="member-tag">
                        {member.avatar ? (
                          <img src={member.avatar} alt={member.name} className="member-avatar" />
                        ) : (
                          <div className="member-initials">{member.initials}</div>
                        )}
                        <span className="member-name">{member.name}</span>
                        <button
                          className="remove-member-btn"
                          onClick={() => handleRemoveMember(member.id)}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="content-section">
              <label className="template-label">Choisir un modèle de tableau</label>
              <div className="templates-grid">
                {templates.map((template) => (
                  <label key={template.id} className="template-option">
                    <input
                      type="radio"
                      name="template"
                      value={template.id}
                      checked={selectedTemplate === template.id}
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      className="template-radio"
                    />
                    <div className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}>
                      <div className="template-icon-wrapper" style={{ color: template.color }}>
                        <span className="material-symbols-outlined">{template.icon}</span>
                      </div>
                      <div className="template-info">
                        <p className="template-name">{template.name}</p>
                        <p className="template-description">{template.description}</p>
                      </div>
                      {selectedTemplate === template.id && (
                        <div className="template-check">
                          <CheckCircle size={20} className="filled" />
                        </div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button className="import-link">Importer un projet depuis CSV</button>
            <div className="footer-actions">
              <button className="cancel-btn" onClick={() => navigate('/dashboard')}>
                Annuler
              </button>
              <button className="create-btn" onClick={handleSubmit}>
                <Plus size={18} />
                Créer le Projet
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default CreateProjectPage
