import { Routes, Route } from 'react-router-dom';
import HomePage from '../Pages/HomePage';
import LoginPage from '../Pages/LoginPage';
import RegisterPage from '../Pages/RegisterPage';
import Layout from '../Layout';
import DictionaryPage from '../Pages/DictionaryPage';
import ProtectedRoute from './ProtectedRoute';
import AddPage from '../Pages/AddPage';
import OAuthCallback from '../Pages/LoginPage/Components/OAuthCallback';
import MyPage from '../Pages/MyPage';
import Profile from '../Pages/MyPage/Components/Profile';
import UserLog from '../Pages/MyPage/Components/UserLog';
import ArenaPage from '../Pages/ArenaPage';
import Arena from '../Pages/ArenaPage/Components/Arena/Arena';
import ArenaLobby from '../Pages/ArenaPage/Components/Lobby/ArenaLobby';
import ForumPage from '../Pages/ForumPage';
import WeeklyForum from '../Pages/ForumPage/Components/WeeklyForum';
import ForumEntrance from '../Pages/ForumPage/Components/Entrance';
import ForumInternal from '../Pages/ForumPage/Components/WeeklyForum/Components/ForumInternal';
import ForumHistory from '../Pages/ForumPage/Components/History';
function Router() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dictionary" element={<DictionaryPage />} />
        <Route path="/arena" element={<ArenaPage />}>
          <Route index element={<ArenaLobby />} />
          <Route path="game" element={<Arena />} />
        </Route>
        <Route path="/forum" element={<ForumPage />}>
          <Route index element={<ForumEntrance />} />
          <Route path="weekly">
            <Route index element={<WeeklyForum />} />
            <Route path="day" element={<ForumInternal />} />
          </Route>
          <Route path="history" element={<ForumHistory />} />
        </Route>
        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddPage />
            </ProtectedRoute>
          }
        />
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route path="/mypage" element={<MyPage />}>
          <Route index element={<Profile />} />
          <Route path="profile" element={<Profile />} />
          <Route path="userlog" element={<UserLog />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default Router;
