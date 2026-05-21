import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from 'react-router-dom';
import { getSession } from './authStorage';
import AppShell from './components/AppShell';
import SplashPage from './pages/SplashPage';
import Splash2Page from './pages/Splash2Page';
import LanguageSelectionPage from './pages/LanguageSelectionPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage';
import CommunityPage from './pages/CommunityPage';
import FriendsPage from './pages/FriendsPage';
import MessagesPage from './pages/MessagesPage';
import TarekChatPage from './pages/TarekChatPage';
import MyProfilePage from './pages/MyProfilePage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import CreatePostPage from './pages/CreatePostPage';
import CreateStoryPage from './pages/CreateStoryPage';
import PostDetailsPage from './pages/PostDetailsPage';
import EditProfilePage from './pages/EditProfilePage';
import SettingsPage from './pages/SettingsPage';

function ProtectedRoute() {
  if (!getSession()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

function GuestRoute() {
  if (getSession()) {
    return <Navigate to="/home" replace />;
  }
  return <Outlet />;
}

function CatchAllRoute() {
  if (getSession()) {
    return <Navigate to="/home" replace />;
  }
  return <Navigate to="/" replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<SplashPage />} />
        <Route path="/intro" element={<Splash2Page />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/language" element={<LanguageSelectionPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/friends" element={<FriendsPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/chat/tarek" element={<TarekChatPage />} />
          <Route path="/my-profile" element={<MyProfilePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/create-post" element={<CreatePostPage />} />
          <Route path="/create-story" element={<CreateStoryPage />} />
          <Route path="/post-details" element={<PostDetailsPage />} />
          <Route path="/edit-profile" element={<EditProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<CatchAllRoute />} />
      </Route>
    </Routes>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
