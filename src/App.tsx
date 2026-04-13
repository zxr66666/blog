import React from 'react';
import { Layout } from 'antd';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppHeader from './components/Header';
import PrivateRoute from './components/PrivateRoute';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Profile from './pages/Profile';
import './styles/App.css';

const { Content, Footer } = Layout;

function App() {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <AppHeader />
        <Content style={{ backgroundColor: '#f5f5f5' }}>
          <Routes>
            {/* 公开路由 */}
            <Route path="/login" element={<Auth />} />
            <Route path="/register" element={<Auth />} />

            {/* 首页 */}
            <Route path="/" element={<Home />} />

            {/* 受保护的路由 */}
            <Route element={<PrivateRoute />}>
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Content>
        <Footer style={{ textAlign: 'center', backgroundColor: '#fff' }}>
          Blog Platform ©{new Date().getFullYear()} - 分享技术，传播知识
        </Footer>
      </Layout>
    </Router>
  );
}

export default App;
