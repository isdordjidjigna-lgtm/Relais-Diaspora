
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import type { ReactNode } from 'react'

import Welcome from './pages/Welcome'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/dashboard/Dashboard'
import NewRequest from './pages/requests/NewRequest'
import RequestList from './pages/requests/RequestList'
import RequestDetail from './pages/requests/RequestDetail'
import MakeOffer from './pages/requests/MakeOffer'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Verification from './pages/auth/Verification'
import MissionTracking from './pages/missions/MissionTracking'
import MissionChat from './pages/missions/MissionChat'
import EnterCode from './pages/missions/EnterCode'
import PaymentInit from './pages/payments/PaymentInit'
import PaymentConfirm from './pages/payments/PaymentConfirm'
import IntervenantValidation from './pages/backoffice/IntervenantValidation'
import AlertList from './pages/backoffice/AlertList'
import DisputeList from './pages/backoffice/DisputeList'
import HandoverCode from './pages/missions/HandoverCode'
import MissionInProgress from './pages/missions/MissionInProgress'
import PaymentDispute from './pages/payments/PaymentDispute'
import {
  AdminArbitration,
  AvailableRequests,
  ClosureReceipt,
  DisputeDecision,
  DisputeReview,
  MessageList,
  OffersReceived,
  Offline,
  ProviderMissions,
  ProviderProfile,
  SecureCall,
} from './pages/MockupScreens'

function ProtectedRoute({ children }: { children: ReactNode }) {
  return localStorage.getItem('token') ? (
    children
  ) : (
    <Navigate to="/connexion" replace />
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/verification" element={<Verification />} />

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/accueil" element={<Dashboard />} />
          <Route path="/demander" element={<NewRequest />} />
          <Route path="/suivi" element={<RequestList />} />
          <Route path="/suivi/:requestId" element={<RequestDetail />} />
          <Route path="/suivi/:requestId/offres" element={<OffersReceived />} />
          <Route path="/demandes/:requestId/offres" element={<OffersReceived />} />
          <Route path="/demandes/:requestId/offre" element={<MakeOffer />} />
          <Route path="/messages" element={<MessageList />} />
          <Route path="/messages/:missionId" element={<MissionChat />} />
          <Route path="/messages/:missionId/appel" element={<SecureCall />} />
          <Route path="/missions/:missionId" element={<MissionTracking />} />
          <Route path="/missions/:missionId/code-remise" element={<HandoverCode />} />
          <Route path="/missions/:missionId/recu-cloture" element={<ClosureReceipt />} />
          <Route path="/intervenant/profil" element={<ProviderProfile />} />
          <Route path="/intervenant/demandes" element={<AvailableRequests />} />
          <Route path="/intervenant/missions" element={<ProviderMissions />} />
          <Route
            path="/intervenant/missions/:missionId"
            element={<MissionInProgress />}
          />
          <Route
            path="/intervenant/missions/:missionId/saisie-code"
            element={<EnterCode />}
          />
          <Route path="/litiges/nouveau/:missionId" element={<PaymentDispute />} />
          <Route path="/litiges/:disputeId/decision" element={<DisputeDecision />} />
          <Route path="/litiges/:disputeId" element={<DisputeReview />} />
          <Route path="/hors-ligne" element={<Offline />} />
          <Route path="/paiements/nouveau" element={<PaymentInit />} />
          <Route
            path="/paiements/:paymentId/confirmer"
            element={<PaymentConfirm />}
          />
          <Route
            path="/backoffice/intervenants/valider"
            element={<IntervenantValidation />}
          />
          <Route path="/backoffice/litiges" element={<DisputeList />} />
          <Route
            path="/backoffice/litiges/:disputeId"
            element={<AdminArbitration />}
          />
          <Route path="/backoffice/alertes" element={<AlertList />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
