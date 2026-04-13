import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Avatar,
  Upload,
  message,
  Row,
  Col,
  Divider,
  Select,
  Space,
  Spin,
} from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, CameraOutlined } from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../hooks/useStore';
import { updateUserInfo } from '../store/authSlice';
import authService from '../services/authService';
import styles from '../styles/Profile.module.css';

const Profile: React.FC = () => {
  const [form] = Form.useForm();
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string>(user?.avatar || '');

  const addCacheBuster = (url: string) =>
    url.includes('?') ? `${url}&_=${Date.now()}` : `${url}?_=${Date.now()}`;

  useEffect(() => {
    if (user?.avatar) {
      setAvatarUrl(addCacheBuster(user.avatar));
    }
  }, [user?.avatar]);

  const handleUpdateProfile = async (values: any) => {
    try {
      setLoading(true);
      const response = await authService.updateProfile(values);

      if (response.code === 200 || response.code === 0) {
        dispatch(updateUserInfo(response.data));
        message.success('个人信息更新成功！');
        form.setFieldsValue(response.data);
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || '更新失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setAvatarUrl(previewUrl);

    try {
      setAvatarLoading(true);
      const response = await authService.uploadAvatar(file);
      
      console.log('上传响应:', response);
      
      // 检查业务响应格式
      if (!response?.data?.avatar) {
        console.error('响应数据格式错误:', response);
        throw new Error(response?.message || '服务器未返回头像URL');
      }

      const uploadedUrl = response.data.avatar;
      const uploadedUrlWithCache = addCacheBuster(uploadedUrl);
      
      console.log('上传成功，新头像URL:', uploadedUrl);
      
      // 更新Redux状态和表单
      dispatch(updateUserInfo({ avatar: uploadedUrl }));
      form.setFieldValue('avatar', uploadedUrl);
      setAvatarUrl(uploadedUrlWithCache);
      message.success('头像上传成功！');
    } catch (error: any) {
      // 处理axios错误
      console.error('上传错误:', error);
      const errorMsg = error.response?.data?.message || error.message || '上传头像失败';
      message.error(errorMsg);
      setAvatarUrl(previewUrl); // 上传失败时保持预览
    } finally {
      setAvatarLoading(false);
      if (previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    }

    return false;
  }

  if (!user) {
    return <Spin />;
  }

  return (
    <div className={styles.profileContainer}>
      <Row gutter={24}>
        <Col xs={24} sm={24} md={6}>
          <Card bordered={false}>
            <div className={styles.avatarContainer}>
              <Avatar
                src={avatarUrl}
                icon={<UserOutlined />}
                size={120}
                style={{ backgroundColor: '#1890ff', marginBottom: '16px' }}
              />
              <Upload
                maxCount={1}
                beforeUpload={handleAvatarUpload}
                showUploadList={false}
              >
                <Button
                  icon={<CameraOutlined />}
                  loading={avatarLoading}
                  block
                >
                  更新头像
                </Button>
              </Upload>
            </div>
            <Divider />
            <div className={styles.userStats}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>128</div>
                <div className={styles.statLabel}>粉丝</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>45</div>
                <div className={styles.statLabel}>关注</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>23</div>
                <div className={styles.statLabel}>文章</div>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={24} md={18}>
          <Card title="个人信息" bordered={false}>
            <Form
              form={form}
              layout="vertical"
              initialValues={user}
              onFinish={handleUpdateProfile}
              autoComplete="off"
            >
              <Row gutter={24}>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    label="用户名"
                    name="username"
                    rules={[{ required: true, message: '请输入用户名' }]}
                  >
                    <Input prefix={<UserOutlined />} disabled />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    label="昵称"
                    name="nickname"
                    rules={[{ required: true, message: '请输入昵称' }]}
                  >
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={24}>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    label="邮箱"
                    name="email"
                    rules={[
                      { required: true, message: '请输入邮箱' },
                      { type: 'email', message: '请输入正确的邮箱格式' },
                    ]}
                  >
                    <Input prefix={<MailOutlined />} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    label="手机号"
                    name="phone"
                    rules={[
                      {
                        pattern: /^1[3-9]\d{9}$/,
                        message: '请输入正确的手机号',
                      },
                    ]}
                  >
                    <Input prefix={<PhoneOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={24}>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item label="性别" name="gender">
                    <Select
                      placeholder="选择性别"
                      options={[
                        { label: '未知', value: 0 },
                        { label: '男', value: 1 },
                        { label: '女', value: 2 },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" loading={loading}>
                    保存修改
                  </Button>
                  <Button onClick={() => form.resetFields()}>
                    取消
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;

