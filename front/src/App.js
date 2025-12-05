import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import ScrollToTop from './components/ScrollTop';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/Home-page';
import Start from './pages/Start';
import Card from './pages/err';
import MyPosts from './pages/myposts'

import MuseumsPage from './pages/MuseumsPage';
import MuseumDetailPage from './pages/MuseumDetailPage';
import AllApprovedPosts from './pages/Posts';
import GameSelection from './pages/GameSelection';

import Dashboard from './pages/Admin/Dashboard';
import AdminMuseums from './pages/Admin/AdminMuseums';
import ApprovePosts from './pages/Admin/ApprovePosts';
import UserTable from './pages/Admin/UserTable';

import './styles/App.css';
import EditProfile from './pages/EditProfile';
import ForgetPassword from './pages/ForgetPassword';
import CreatePost from './components/CreatePost';
import About from './pages/about';
import Chatbot from './pages/chatbot';

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* general*/}
        <Route path="/" element={<HomePage />} />
        <Route path="/start" element={<Start />} />
        <Route path="/signin" element={<Start setUser={setUser} />} />
        <Route path="/signup" element={<Start />} />
        <Route path="/museums" element={<MuseumsPage />} />
        <Route path="/museum/:id" element={<MuseumDetailPage />} />
        <Route path="/editprofile" element={<EditProfile />} />
        <Route path="/forgetpassword" element={<ForgetPassword />} />
        <Route path="/createpost" element={<CreatePost />} />
        <Route path="/about" element={<About />} />
        <Route path="/myposts" element={<MyPosts />} />
        <Route path="*" element={<Card />} />



        {/* url when user is signin only */}
        <Route
          path="/chatbot"
          element={
            <ProtectedRoute roles={["USER", "ADMIN"]}>
              <Chatbot />
            </ProtectedRoute>
          }
        />
        <Route
          path="/games"
          element={
            <ProtectedRoute roles={["USER", "ADMIN"]}>
              <GameSelection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/posts"
          element={
            <ProtectedRoute roles={["USER", "ADMIN"]}>
              <AllApprovedPosts />
            </ProtectedRoute>
          }
        />
        {/* (Protected) */}
        <Route path="/dashboard" element={
          <ProtectedRoute role="ADMIN">
            <Dashboard />
          </ProtectedRoute>
        }/>

        <Route path="/adminmuseums" element={
          <ProtectedRoute role="ADMIN">
            <AdminMuseums />
          </ProtectedRoute>
        }/>

        <Route path="/approvals" element={
          <ProtectedRoute role="ADMIN">
            <ApprovePosts />
          </ProtectedRoute>
        }/>

        <Route path="/users" element={
          <ProtectedRoute role="ADMIN">
            <UserTable />
          </ProtectedRoute>
        }/>
      </Routes>
    </Router>
  );
}

export default App;
