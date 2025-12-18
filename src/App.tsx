import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import OnboardingTemplatePage from './pages/OnboardingTemplatePage'
import OnboardingConfigurePage from './pages/OnboardingConfigurePage'
import OnboardingReadyPage from './pages/OnboardingReadyPage'
import DashboardPage from './pages/DashboardPage'
import KanbanPage from './pages/KanbanPage'
import CalendarPage from './pages/CalendarPage'
import MessagesPage from './pages/MessagesPage'
import CreateTaskPage from './pages/CreateTaskPage'
import CreateProjectPage from './pages/CreateProjectPage'
import CreateEventPage from './pages/CreateEventPage'
import CreateTransactionPage from './pages/CreateTransactionPage'
import CreateContactPage from './pages/CreateContactPage'
import FinanceLandingPage from './pages/FinanceLandingPage'
import FinanceTransactionsPage from './pages/FinanceTransactionsPage'
import FinanceBudgetsPage from './pages/FinanceBudgetsPage'
import FinanceReportsPage from './pages/FinanceReportsPage'
import ManagementLandingPage from './pages/ManagementLandingPage'
import ManagementContactsPage from './pages/ManagementContactsPage'
import ManagementTasksPage from './pages/ManagementTasksPage'
import ManagementTeamPage from './pages/ManagementTeamPage'
import ManagementFilesPage from './pages/ManagementFilesPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/onboarding/template" element={<OnboardingTemplatePage />} />
        <Route path="/onboarding/configure" element={<OnboardingConfigurePage />} />
        <Route path="/onboarding/ready" element={<OnboardingReadyPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/projects" element={<KanbanPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/finance" element={<FinanceLandingPage />} />
        <Route path="/finance/transactions" element={<FinanceTransactionsPage />} />
        <Route path="/finance/budgets" element={<FinanceBudgetsPage />} />
        <Route path="/finance/reports" element={<FinanceReportsPage />} />
        <Route path="/management" element={<ManagementLandingPage />} />
        <Route path="/management/contacts" element={<ManagementContactsPage />} />
        <Route path="/management/tasks" element={<ManagementTasksPage />} />
        <Route path="/management/team" element={<ManagementTeamPage />} />
        <Route path="/management/files" element={<ManagementFilesPage />} />
        <Route path="/create/task" element={<CreateTaskPage />} />
        <Route path="/create/project" element={<CreateProjectPage />} />
        <Route path="/create/event" element={<CreateEventPage />} />
        <Route path="/create/transaction" element={<CreateTransactionPage />} />
        <Route path="/create/contact" element={<CreateContactPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App


