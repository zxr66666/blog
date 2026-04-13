import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message, Card, Tabs, Modal } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useStore';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/authSlice';
import authService from '../services/authService';
import styles from '../styles/Auth.module.css';

const Auth: React.FC = () => {
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  // 登录
  const handleLogin = async (values: any) => {
    try {
      setLoading(true);
      dispatch(loginStart());
      
      const response = await authService.login({
        username: values.username,
        password: values.password,
      });

      if (response.code === 200 || response.code === 0) {
        // 登录成功前，先清理旧数据确保干净状态
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        dispatch(
          loginSuccess({
            user: response.data.user,
            token: response.data.token,
          })
        );
        message.success('登录成功！');
        navigate('/');
      } else {
        throw new Error(response.message || '登录失败');
      }
    } catch (error: any) {
      console.error('登录错误:', error);
      const errorMsg = error.response?.data?.message || error.message || '登录失败，请重试';
      dispatch(loginFailure(errorMsg));
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // 注册
  const handleRegister = async (values: any) => {
    if (values.password !== values.confirmPassword) {
      message.error('两次密码输入不一致');
      return;
    }

    try {
      setLoading(true);
      const response = await authService.register({
        username: values.username,
        password: values.password,
        nickname: values.nickname,
        email: values.email,
      });

      if (response.code === 200 || response.code === 0 || response.message) {
        // 注册成功后完全清除旧的认证信息
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        dispatch(logout());
        
        // 清空所有表单
        registerForm.resetFields();
        loginForm.resetFields();

        message.success('注册成功，请使用新账户登录！');
        // 延迟切换到登录tab，确保状态更新完成
        setTimeout(() => {
          setActiveTab('login');
        }, 100);
      } else {
        throw new Error(response.message || '注册失败');
      }
    } catch (error: any) {
      console.error('注册错误:', error);
      const errorMsg = error.response?.data?.message || error.message || '注册失败，请重试';
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // 忘记密码
  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      message.error('请输入邮箱地址');
      return;
    }

    try {
      setForgotLoading(true);
      await authService.forgotPassword(forgotEmail);
      message.success('重置密码链接已发送到你的邮箱，请检查邮件');
      setForgotPasswordModal(false);
      setForgotEmail('');
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.message || '请求失败';
      message.error(errorMsg);
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authContent}>
        <Card
          title={
            <div style={{ textAlign: 'center', fontSize: '24px', fontWeight: 'bold' }}>
              Blog平台
            </div>
          }
          bordered={false}
          style={{ maxWidth: '400px', width: '100%' }}
        >
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              {
                key: 'login',
                label: '登录',
                children: (
                  <Form
                    form={loginForm}
                    layout="vertical"
                    onFinish={handleLogin}
                    autoComplete="off"
                    size="large"
                  >
                    <Form.Item
                      name="username"
                      rules={[
                        {
                          required: true,
                          message: '请输入用户名',
                        },
                      ]}
                    >
                      <Input placeholder="用户名" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item
                      name="password"
                      rules={[
                        {
                          required: true,
                          message: '请输入密码',
                        },
                      ]}
                    >
                      <Input.Password placeholder="密码" prefix={<LockOutlined />} />
                    </Form.Item>

                    <Form.Item name="remember" valuePropName="checked" initialValue={true}>
                      <Checkbox>记住我</Checkbox>
                    </Form.Item>

                    <Form.Item>
                      <Button type="primary" htmlType="submit" block loading={loading}>
                        登录
                      </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center' }}>
                      <Button
                        type="link"
                        onClick={() => setForgotPasswordModal(true)}
                        style={{ padding: '0' }}
                      >
                        忘记密码？
                      </Button>
                    </div>
                  </Form>
                ),
              },
              {
                key: 'register',
                label: '注册',
                children: (
                  <Form
                    form={registerForm}
                    layout="vertical"
                    onFinish={handleRegister}
                    autoComplete="off"
                    size="large"
                  >
                    <Form.Item
                      name="username"
                      rules={[
                        {
                          required: true,
                          message: '请输入用户名',
                        },
                        {
                          min: 3,
                          message: '用户名至少3个字符',
                        },
                      ]}
                    >
                      <Input placeholder="用户名" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item
                      name="nickname"
                      rules={[
                        {
                          required: true,
                          message: '请输入昵称',
                        },
                      ]}
                    >
                      <Input placeholder="昵称" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item
                      name="email"
                      rules={[
                        {
                          required: true,
                          message: '请输入邮箱',
                        },
                        {
                          type: 'email',
                          message: '请输入正确的邮箱格式',
                        },
                      ]}
                    >
                      <Input placeholder="邮箱" prefix={<MailOutlined />} />
                    </Form.Item>

                    <Form.Item
                      name="password"
                      rules={[
                        {
                          required: true,
                          message: '请输入密码',
                        },
                        {
                          min: 6,
                          message: '密码至少6个字符',
                        },
                      ]}
                    >
                      <Input.Password placeholder="密码" prefix={<LockOutlined />} />
                    </Form.Item>

                    <Form.Item
                      name="confirmPassword"
                      rules={[
                        {
                          required: true,
                          message: '请确认密码',
                        },
                      ]}
                    >
                      <Input.Password placeholder="确认密码" prefix={<LockOutlined />} />
                    </Form.Item>

                    <Form.Item>
                      <Button type="primary" htmlType="submit" block loading={loading}>
                        注册
                      </Button>
                    </Form.Item>
                  </Form>
                ),
              },
            ]}
          />
        </Card>
      </div>

      <Modal
        title="忘记密码"
        open={forgotPasswordModal}
        onOk={handleForgotPassword}
        onCancel={() => setForgotPasswordModal(false)}
        confirmLoading={forgotLoading}
      >
        <Form layout="vertical">
          <Form.Item label="请输入您的邮箱地址">
            <Input
              type="email"
              placeholder="邮箱地址"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              prefix={<MailOutlined />}
            />
          </Form.Item>
          <p style={{ fontSize: '12px', color: '#666' }}>
            我们会向您的邮箱发送密码重置链接，请检查您的邮件并按照提示重置密码。
          </p>
        </Form>
      </Modal>
    </div>
  );
};

export default Auth;
