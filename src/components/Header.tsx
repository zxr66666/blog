import React, { useState } from 'react';
import { Layout, Avatar, Dropdown, Button, Space, Input } from 'antd';
import {
  UserOutlined,
  LogoutOutlined,
  FileTextOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useStore';
import { logout } from '../store/authSlice';
import styles from '../styles/Header.module.css';

const { Header } = Layout;

const AppHeader: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [searchValue, setSearchValue] = useState('');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleSearch = () => {
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
    }
  };

  const userMenuItems = [
    {
      key: '1',
      label: '个人信息',
      icon: <UserOutlined />,
      onClick: () => navigate('/profile'),
    },
    {
      key: '2',
      label: '我的文章',
      icon: <FileTextOutlined />,
      onClick: () => navigate('/my-articles'),
    },
    {
      type: 'divider',
    },
    {
      key: '3',
      label: '登出',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <Header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo} onClick={() => navigate('/')}>
          <FileTextOutlined style={{ fontSize: '24px', marginRight: '8px' }} />
          <span>Blog</span>
        </div>

        <div className={styles.searchContainer}>
          <Input
            placeholder="搜索文章..."
            prefix={<SearchOutlined />}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onPressEnter={handleSearch}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.right}>
          {isAuthenticated ? (
            <Space size="large">
              <Button type="primary" onClick={() => navigate('/write')}>
                写文章
              </Button>
              <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
                <Avatar
                  src={user?.avatar}
                  icon={<UserOutlined />}
                  style={{ cursor: 'pointer', backgroundColor: '#1890ff' }}
                />
              </Dropdown>
            </Space>
          ) : (
            <Space>
              <Button type="primary" onClick={() => navigate('/login')}>
                登录
              </Button>
              <Button onClick={() => navigate('/register')}>注册</Button>
            </Space>
          )}
        </div>
      </div>
    </Header>
  );
};

export default AppHeader;
