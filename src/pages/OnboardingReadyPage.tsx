import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { Check, LayoutDashboard, FileText, User, Rocket } from 'lucide-react'
import './OnboardingReadyPage.css'

const OnboardingReadyPage = () => {
  const navigate = useNavigate()

  const handleLaunch = () => {
    navigate('/dashboard')
  }

  const actionCards = [
    {
      icon: LayoutDashboard,
      title: 'Accéder au Tableau de Bord',
      description: 'Vue d\'ensemble de vos projets, tâches et activités récentes.',
      path: '/dashboard',
    },
    {
      icon: FileText,
      title: 'Créer un premier projet',
      description: 'Lancez votre première initiative et assignez des tâches.',
      path: '/create/project',
    },
    {
      icon: User,
      title: 'Personnaliser mon profil',
      description: 'Ajoutez votre photo et complétez vos informations.',
      path: '/settings',
    },
  ]

  const handleCardClick = (path: string) => {
    navigate(path)
  }

  return (
    <div className="onboarding-page">
      <div className="onboarding-header">
        <Logo />
        <div className="progress-indicator">
          <span>Step 4 of 4</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      <div className="onboarding-content ready-content">
        <div className="success-icon">
          <Check size={64} />
        </div>
        <h1>Félicitations! Votre espace est prêt.</h1>
        <p className="success-message">
          Bienvenue sur Allora. L'espace de travail Acme Corp a été configuré avec succès. Vous pouvez maintenant inviter votre équipe et lancer vos projets.
        </p>

        <div className="action-cards">
          {actionCards.map((card, index) => {
            const Icon = card.icon
            return (
              <div 
                key={index} 
                className="action-card"
                onClick={() => handleCardClick(card.path)}
              >
                <div className="action-card-icon">
                  <Icon size={24} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            )
          })}
        </div>

        <a href="#" className="help-link">
          Besoin d'aide pour démarrer ? Consulter le guide de démarrage rapide
        </a>
      </div>

      <div className="onboarding-footer ready-footer">
        <button className="launch-button" onClick={handleLaunch}>
          <Rocket size={20} />
          Lancer Allora
        </button>
      </div>
    </div>
  )
}

export default OnboardingReadyPage


