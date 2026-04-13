// 用户类型
export interface User {
  id: number;
  username: string;
  nickname: string;
  email: string;
  phone: string;
  avatar: string;
  gender: number;
  create_time: string;
  update_time: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  nickname: string;
  email: string;
}

export interface LoginResponse {
  code: number;
  data: {
    token: string;
    user: User;
  };
  message: string;
}

// 文章类型
export interface Article {
  id: number;
  user_id: number;
  title: string;
  content: string;
  cover: string;
  status: number;
  view_count: number;
  like_count: number;
  create_time: string;
  update_time: string;
  user?: User;
  categories?: Category[];
  tags?: Tag[];
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface Tag {
  id: number;
  name: string;
}

// 分页类型
export interface PageParams {
  page: number;
  pageSize: number;
}

export interface PageResponse<T> {
  code: number;
  data: {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
  };
  message: string;
}

// API响应类型
export interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}
