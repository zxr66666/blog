import axiosInstance from './http';
import { User, ApiResponse, PageParams, PageResponse } from '../types';

const userService = {
  // 获取用户详情
  getUserDetail: async (userId: number) => {
    const response = await axiosInstance.get<ApiResponse<User>>(`/users/${userId}`);
    return response.data;
  },

  // 获取用户列表
  getUsers: async (params: PageParams) => {
    const response = await axiosInstance.get<PageResponse<User>>('/users', {
      params,
    });
    return response.data;
  },

  // 关注用户
  followUser: async (userId: number) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>(`/users/${userId}/follow`);
    return response.data;
  },

  // 取消关注
  unfollowUser: async (userId: number) => {
    const response = await axiosInstance.delete<ApiResponse<{ message: string }>>(`/users/${userId}/follow`);
    return response.data;
  },

  // 获取粉丝列表
  getFollowers: async (userId: number, params: PageParams) => {
    const response = await axiosInstance.get<PageResponse<User>>(`/users/${userId}/followers`, {
      params,
    });
    return response.data;
  },

  // 获取关注列表
  getFollowing: async (userId: number, params: PageParams) => {
    const response = await axiosInstance.get<PageResponse<User>>(`/users/${userId}/following`, {
      params,
    });
    return response.data;
  },
};

export default userService;
