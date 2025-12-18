import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { Rocket, Users, Store, Briefcase } from 'lucide-react'
import './OnboardingTemplatePage.css'

type TemplateType = 'enterprise' | 'association' | 'artisan' | 'freelance' | null

const templates = [
  {
    id: 'enterprise' as TemplateType,
    title: 'Entreprise / Startup',
    icon: Rocket,
    description: 'For scaling teams and structured workflows with advanced permissions.',
  },
  {
    id: 'association' as TemplateType,
    icon: Users,
    title: 'Association / Collectif',
    description: 'For community management, member coordination and events.',
  },
  {
    id: 'artisan' as TemplateType,
    icon: Store,
    title: 'Artisan / Commerçant',
    description: 'For inventory tracking, POS integration, and local sales.',
  },
  {
    id: 'freelance' as TemplateType,
    icon: Briefcase,
    title: 'Freelance / Indép.',
    description: 'For project tracking, simple invoicing, and client management.',
  },
]

const OnboardingTemplatePage = () => {
  const navigate = useNavigate()
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('enterprise')

  const handleContinue = () => {
    navigate('/onboarding/configure')
  }

  return (
    <div className="onboarding-page">
      <div className="onboarding-header">
        <Logo />
        <div className="progress-indicator">
          <span>Step 2 of 4</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '50%' }}></div>
          </div>
        </div>
      </div>

      <div className="onboarding-content">
        <h1>Let's set up your workspace.</h1>
        <p className="subtitle">
          Select the template that best fits your organization to get pre-configured tools.
        </p>

        <div className="templates-grid">
          {templates.map((template) => {
            const Icon = template.icon
            const isSelected = selectedTemplate === template.id
            return (
              <div
                key={template.id}
                className={`template-card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                {isSelected && (
                  <div className="selected-checkmark">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M16.667 5L7.5 14.167 3.333 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
                <div className="template-icon">
                  <Icon size={32} />
                </div>
                <h3>{template.title}</h3>
                <p>{template.description}</p>
              </div>
            )
          })}
        </div>

        <a href="#" className="configure-link">
          I want to configure it from scratch instead →
        </a>
      </div>

      <div className="onboarding-footer">
        <button className="back-button" onClick={() => navigate('/signup')}>
          Back
        </button>
        <button className="continue-button" onClick={handleContinue}>
          Continue →
        </button>
      </div>
    </div>
  )
}

export default OnboardingTemplatePage



