import axiosInstance from './http';
import { Article, PageParams, PageResponse, ApiResponse } from '../types';

const articleService = {
  // 获取推荐文章列表
  getRecommendedArticles: async (params: PageParams) => {
    const response = await axiosInstance.get<PageResponse<Article>>('/articles/recommended', {
      params,
    });
    return response.data;
  },

  // 获取文章详情
  getArticleDetail: async (id: number) => {
    const response = await axiosInstance.get<ApiResponse<Article>>(`/articles/${id}`);
    return response.data;
  },

  // 创建文章
  createArticle: async (data: Partial<Article>) => {
    const response = await axiosInstance.post<ApiResponse<Article>>('/articles', data);
    return response.data;
  },

  // 更新文章
  updateArticle: async (id: number, data: Partial<Article>) => {
    const response = await axiosInstance.put<ApiResponse<Article>>(`/articles/${id}`, data);
    return response.data;
  },

  // 删除文章
  deleteArticle: async (id: number) => {
    const response = await axiosInstance.delete<ApiResponse<{ message: string }>>(`/articles/${id}`);
    return response.data;
  },

  // 获取用户的文章列表
  getUserArticles: async (userId: number, params: PageParams) => {
    const response = await axiosInstance.get<PageResponse<Article>>(`/articles/user/${userId}`, {
      params,
    });
    return response.data;
  },

  // 点赞文章
  likeArticle: async (articleId: number) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>(`/articles/${articleId}/like`);
    return response.data;
  },

  // 取消点赞
  unlikeArticle: async (articleId: number) => {
    const response = await axiosInstance.delete<ApiResponse<{ message: string }>>(`/articles/${articleId}/like`);
    return response.data;
  },

  // 收藏文章
  favoriteArticle: async (articleId: number) => {
    const response = await axiosInstance.post<ApiResponse<{ message: string }>>(`/articles/${articleId}/favorite`);
    return response.data;
  },

  // 取消收藏
  unfavoriteArticle: async (articleId: number) => {
    const response = await axiosInstance.delete<ApiResponse<{ message: string }>>(`/articles/${articleId}/favorite`);
    return response.data;
  },
};

export default articleService;
