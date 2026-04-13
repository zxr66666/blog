import axiosInstance from './http';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  User,
  ApiResponse,
} from '../types';

const authService = {
  // 登录
  login: async (data: LoginRequest) => {
    const response = await axiosInstance.post<LoginResponse>('/auth/login', data);
    return response.data;
  },

  // 注册
  register: async (data: RegisterRequest) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>('/auth/register', data);
    return response.data;
  },

  // 获取当前用户信息
  getCurrentUser: async () => {
    const response = await axiosInstance.get<ApiResponse<User>>('/auth/me');
    return response.data;
  },

  // 忘记密码
  forgotPassword: async (email: string) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>('/auth/forgot-password', {
      email,
    });
    return response.data;
  },

  // 重置密码
  resetPassword: async (token: string, newPassword: string) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>('/auth/reset-password', {
      token,
      newPassword,
    });
    return response.data;
  },

  // 更新用户信息
  updateProfile: async (data: Partial<User>) => {
    const response = await axiosInstance.put<ApiResponse<User>>('/auth/profile', data);
    return response.data;
  },

  // 上传头像
  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post<ApiResponse<{ avatar: string }>>('/auth/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // 登出
  logout: async () => {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
  },
};

export default authService;
