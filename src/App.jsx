import { Navigate, Route, Routes } from "react-router-dom";

import { useApp } from "./Context/useApp";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Companies from "./Pages/Companies";
import Aptitude from "./Pages/Aptitude";
import AptitudeResult from "./Pages/AptitudeResult";
import Applications from "./Pages/Applications";
import PlacementDrives from "./Pages/PlacementDrives";
import Profile from "./Pages/Profile";
import Notifications from "./Pages/Notifications";
import Settings from "./Pages/Settings";
import NotFound from "./Pages/NotFound";

import Layout from "./Components/Layout";

function ProtectedLayout() {
  const { user } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout />;
}

export default function App() {
  const { user } = useApp();

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />

      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/aptitude/result" element={<AptitudeResult />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/drives" element={<PlacementDrives />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}