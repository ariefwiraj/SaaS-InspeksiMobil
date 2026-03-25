import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import PublicLayout from "./layouts/PublicLayout"
import AuthLayout from "./layouts/AuthLayout"
import AppLayout from "./layouts/AppLayout"
import InspectionLayout from "./layouts/InspectionLayout"

import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import InspectionStart from "./pages/InspectionStart"
import History from "./pages/History"
import InspectionWizard from "./pages/InspectionWizard"
import InspectionResult from "./pages/InspectionResult"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
        </Route>
        
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/inspection/:id/result" element={<InspectionResult />} />
        </Route>

        <Route element={<InspectionLayout />}>
          <Route path="/inspection/new" element={<InspectionStart />} />
          <Route path="/inspection/:id/step/:stepId" element={<InspectionWizard />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
