import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { 
  ArrowLeft, X, HelpCircle, User, Mail, Phone, MapPin, 
  Tag, Calendar, ChevronDown, Save
} from 'lucide-react'
import './CreateContactPage.css'

const CreateContactPage = () => {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [contactType, setContactType] = useState('')
  const [tags, setTags] = useState([
    { id: '1', name: 'Prospections', color: 'primary' },
    { id: '2', name: 'VIP', color: 'emerald' },
  ])
  const [newTag, setNewTag] = useState('')
  const [lastInteraction, setLastInteraction] = useState('')
  const [notes, setNotes] = useState('')

  const handleRemoveTag = (id: string) => {
    setTags(tags.filter(t => t.id !== id))
  }

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTag.trim()) {
      e.preventDefault()
      setTags([...tags, { id: Date.now().toString(), name: newTag.trim(), color: 'primary' }])
      setNewTag('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <Layout>
      <div className="create-contact-wrapper">
        <header className="contact-header">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate('/dashboard')}>
              <ArrowLeft size={20} />
            </button>
            <div className="header-title-section">
              <h1>Créer un Nouveau Contact</h1>
              <p>Tableau de Bord / Contacts / Nouveau</p>
            </div>
          </div>
          <div className="header-right">
            <button className="header-icon-btn">
              <HelpCircle size={20} />
            </button>
            <button className="header-icon-btn" onClick={() => navigate('/dashboard')}>
              <X size={20} />
            </button>
          </div>
        </header>

        <main className="contact-main">
          <div className="contact-container">
            <div className="introduction">
              <h2>Informations du Contact</h2>
              <p>Remplissez les informations ci-dessous pour ajouter un nouveau membre à votre répertoire Allora. Les champs marqués d'une astérisque (*) sont obligatoires.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <section className="form-section identity-section">
                <div className="avatar-column">
                  <div className="avatar-upload">
                    <div className="avatar-placeholder">
                      <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>add_a_photo</span>
                    </div>
                    <div className="avatar-edit-btn">
                      <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>edit</span>
                    </div>
                  </div>
                  <div className="avatar-info">
                    <p>Photo de profil</p>
                    <span>Format .jpg ou .png max 2Mo</span>
                  </div>
                </div>
                <div className="name-column">
                  <div className="name-row">
                    <label className="form-label-group">
                      <span className="label-text">
                        Prénom <span className="required">*</span>
                      </span>
                      <div className="input-with-icon">
                        <User size={20} className="input-icon" />
                        <input
                          type="text"
                          placeholder="Ex: Camille"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </label>
                    <label className="form-label-group">
                      <span className="label-text">
                        Nom <span className="required">*</span>
                      </span>
                      <input
                        type="text"
                        placeholder="Ex: Bernard"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="form-input"
                        required
                      />
                    </label>
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h3 className="section-title">
                  <span className="title-indicator"></span>
                  Coordonnées
                </h3>
                <div className="coords-grid">
                  <label className="form-label-group">
                    <span className="label-text">Adresse e-mail</span>
                    <div className="input-with-icon">
                      <Mail size={20} className="input-icon" />
                      <input
                        type="email"
                        placeholder="camille.bernard@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                      />
                    </div>
                  </label>
                  <label className="form-label-group">
                    <span className="label-text">Numéro de téléphone</span>
                    <div className="input-with-icon">
                      <Phone size={20} className="input-icon" />
                      <input
                        type="tel"
                        placeholder="+33 6 12 34 56 78"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="form-input"
                      />
                    </div>
                  </label>
                </div>
                <label className="form-label-group">
                  <span className="label-text">Adresse physique</span>
                  <div className="textarea-with-icon">
                    <MapPin size={20} className="textarea-icon" />
                    <textarea
                      placeholder="123 Avenue de la République, 75011 Paris, France"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="form-textarea"
                      rows={3}
                    />
                  </div>
                </label>
              </section>

              <section className="form-section">
                <h3 className="section-title">
                  <span className="title-indicator"></span>
                  Classification & Organisation
                </h3>
                <div className="classification-grid">
                  <label className="form-label-group">
                    <span className="label-text">Type de contact</span>
                    <div className="select-with-icon">
                      <Tag size={20} className="select-icon" />
                      <select
                        value={contactType}
                        onChange={(e) => setContactType(e.target.value)}
                        className="form-select"
                      >
                        <option disabled value="">Sélectionner un type</option>
                        <option value="client">Client</option>
                        <option value="fournisseur">Fournisseur</option>
                        <option value="membre">Membre de l'équipe</option>
                        <option value="benevole">Bénévole</option>
                        <option value="adherent">Adhérent</option>
                        <option value="donateur">Donateur</option>
                      </select>
                      <ChevronDown size={20} className="select-arrow" />
                    </div>
                  </label>
                  <label className="form-label-group">
                    <span className="label-text">Tags</span>
                    <div className="tags-container">
                      {tags.map((tag) => (
                        <div key={tag.id} className={`tag ${tag.color}`}>
                          <span>{tag.name}</span>
                          <button
                            type="button"
                            className="tag-remove"
                            onClick={() => handleRemoveTag(tag.id)}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                      <input
                        type="text"
                        placeholder="Ajouter un tag..."
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={handleAddTag}
                        className="tag-input"
                      />
                    </div>
                  </label>
                </div>
              </section>

              <section className="form-section">
                <h3 className="section-title">
                  <span className="title-indicator"></span>
                  Informations Complémentaires
                </h3>
                <div className="complementary-row">
                  <label className="form-label-group">
                    <span className="label-text">Dernière interaction</span>
                    <div className="input-with-icon">
                      <Calendar size={20} className="input-icon" />
                      <input
                        type="datetime-local"
                        value={lastInteraction}
                        onChange={(e) => setLastInteraction(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <p className="input-hint">Laisser vide pour définir à "Aujourd'hui" automatiquement.</p>
                  </label>
                  <label className="form-label-group notes-label">
                    <span className="label-text">Notes privées</span>
                    <textarea
                      placeholder="Ajouter des notes sur le contexte de la rencontre, préférences, etc..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="form-textarea notes-textarea"
                      rows={8}
                    />
                  </label>
                </div>
              </section>
            </form>
          </div>
        </main>

        <div className="contact-footer">
          <div className="footer-content">
            <button className="cancel-footer-btn" type="button" onClick={() => navigate('/dashboard')}>
              Annuler
            </button>
            <button className="save-footer-btn" type="button" onClick={handleSubmit}>
              <Save size={18} />
              Enregistrer le contact
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default CreateContactPage
