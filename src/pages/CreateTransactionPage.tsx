import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { X, ArrowDown, ArrowUp, ChevronDown, UploadCloud, Trash2, Check } from 'lucide-react'
import './CreateTransactionPage.css'

const CreateTransactionPage = () => {
  const navigate = useNavigate()
  const [transactionType, setTransactionType] = useState<'revenu' | 'depense'>('depense')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('2023-10-27')
  const [time, setTime] = useState('14:30')
  const [contact, setContact] = useState('')
  const [category, setCategory] = useState('Services')
  const [status, setStatus] = useState('Validé')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  const handleReset = () => {
    setTransactionType('depense')
    setAmount('')
    setDate('2023-10-27')
    setTime('14:30')
    setContact('')
    setCategory('Services')
    setStatus('Validé')
    setDescription('')
  }

  return (
    <Layout>
      <div className="create-transaction-wrapper">
        <div className="background-content">
          <div className="background-grid">
            <div className="background-card"></div>
            <div className="background-card"></div>
            <div className="background-card"></div>
          </div>
          <div className="background-large"></div>
        </div>

        <div className="modal-overlay">
          <div className="transaction-modal">
            <div className="modal-header">
              <div className="header-content">
                <h2>Créer une Nouvelle Transaction</h2>
                <p>Remplissez les détails ci-dessous pour ajouter une entrée ou une sortie.</p>
              </div>
              <button className="close-btn" onClick={() => navigate('/dashboard')}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <form className="transaction-form" onSubmit={handleSubmit}>
                <div className="transaction-type-toggle">
                  <div className="toggle-container">
                    <label className="toggle-option">
                      <input
                        type="radio"
                        name="transaction_type"
                        value="revenu"
                        checked={transactionType === 'revenu'}
                        onChange={(e) => setTransactionType(e.target.value as 'revenu' | 'depense')}
                        className="toggle-radio"
                      />
                      <div className={`toggle-button ${transactionType === 'revenu' ? 'active' : ''}`}>
                        <ArrowDown size={18} />
                        Revenu
                      </div>
                    </label>
                    <label className="toggle-option">
                      <input
                        type="radio"
                        name="transaction_type"
                        value="depense"
                        checked={transactionType === 'depense'}
                        onChange={(e) => setTransactionType(e.target.value as 'revenu' | 'depense')}
                        className="toggle-radio"
                      />
                      <div className={`toggle-button ${transactionType === 'depense' ? 'active' : ''}`}>
                        <ArrowUp size={18} />
                        Dépense
                      </div>
                    </label>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-column">
                    <div className="form-group">
                      <label className="form-label">
                        Montant
                        <span className="ttc-badge">TTC</span>
                      </label>
                      <input
                        type="text"
                        placeholder="0,00 €"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="amount-input"
                      />
                    </div>

                    <div className="date-time-grid">
                      <div className="form-group">
                        <label className="form-label">Date</label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="date-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Heure</label>
                        <input
                          type="time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="time-input"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Contact (Client / Fournisseur)</label>
                      <input
                        type="text"
                        placeholder="Rechercher un contact..."
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div className="form-column">
                    <div className="category-status-grid">
                      <div className="form-group">
                        <label className="form-label">Catégorie</label>
                        <div className="select-wrapper">
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="category-select"
                          >
                            <option>Services</option>
                            <option>Matériel</option>
                            <option>Logiciels</option>
                            <option>Marketing</option>
                            <option>Autre</option>
                          </select>
                          <ChevronDown size={20} className="select-arrow" />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Statut</label>
                        <div className="select-wrapper">
                          <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="status-select"
                          >
                            <option>Validé</option>
                            <option>En attente</option>
                            <option>Comptabilisé</option>
                            <option>Rejeté</option>
                          </select>
                          <ChevronDown size={20} className="select-arrow" />
                        </div>
                      </div>
                    </div>

                    <div className="form-group description-group">
                      <label className="form-label">Description</label>
                      <textarea
                        placeholder="Détails de la transaction..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="description-textarea"
                      />
                    </div>
                  </div>
                </div>

                <div className="attachment-section">
                  <label className="form-label">Pièce jointe</label>
                  <div className="attachment-dropzone">
                    <div className="dropzone-icon">
                      <UploadCloud size={24} />
                    </div>
                    <p className="dropzone-text">Cliquez pour uploader ou glissez un fichier</p>
                    <p className="dropzone-hint">SVG, PNG, JPG ou PDF (max. 10MB)</p>
                  </div>
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="reset-btn" type="button" onClick={handleReset}>
                <Trash2 size={18} />
                Réinitialiser
              </button>
              <div className="footer-actions">
                <button className="cancel-btn" type="button" onClick={() => navigate('/dashboard')}>
                  Annuler
                </button>
                <button className="save-btn" type="button" onClick={handleSubmit}>
                  <Check size={18} />
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default CreateTransactionPage
