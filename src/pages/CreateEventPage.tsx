import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { X, Plus, Calendar as CalendarIcon, Users, Clock } from 'lucide-react'
import './CreateEventPage.css'

const CreateEventPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Moyenne',
    project: '',
    assignees: ['User1', 'User2'],
    color: '#6D28D9',
    type: 'Réunion',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    allDay: false,
  })

  const eventTypes = ['Réunion', 'Événement', 'Échéance', 'Tâche']
  const colors = ['#6D28D9', '#10B981', '#3B82F6', '#F59E0B', '#F472B6']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/calendar')
  }

  return (
    <Layout>
      <div className="create-event-page">
        <div className="create-event-modal">
          <div className="modal-header">
            <h1>Créer un nouvel événement</h1>
            <button className="close-button" onClick={() => navigate('/dashboard')}>
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="create-event-form">
            <div className="form-group">
              <label>Titre de l'événement</label>
              <input
                type="text"
                placeholder="Ex: Réunion de lancement du projet Alpha"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Ajouter des détails, un ordre du jour, etc."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Priorité</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option>Faible</option>
                  <option>Moyenne</option>
                  <option>Élevée</option>
                </select>
              </div>
              <div className="form-group">
                <label>Projet associé</label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                >
                  <option>Sélectionner un projet</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Assigner à</label>
              <div className="assignees-container">
                {formData.assignees.map((assignee, index) => (
                  <div key={index} className="assignee-avatar">
                    {assignee.charAt(0)}
                  </div>
                ))}
                <button type="button" className="add-assignee">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Couleur d'affichage</label>
              <div className="colors-container">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`color-swatch ${formData.color === color ? 'selected' : ''}`}
                    style={{ background: color }}
                    onClick={() => setFormData({ ...formData, color })}
                  />
                ))}
                <button type="button" className="add-color">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Type</label>
              <div className="event-types">
                {eventTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`event-type-button ${formData.type === type ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, type })}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date de début</label>
                <div className="date-time-input">
                  <CalendarIcon size={18} />
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Date de fin</label>
                <div className="date-time-input">
                  <CalendarIcon size={18} />
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.allDay}
                  onChange={(e) => setFormData({ ...formData, allDay: e.target.checked })}
                />
                <span>Toute la journée</span>
              </label>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-button" onClick={() => navigate('/dashboard')}>
                Annuler
              </button>
              <button type="submit" className="submit-button">
                Créer l'événement
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}

export default CreateEventPage


