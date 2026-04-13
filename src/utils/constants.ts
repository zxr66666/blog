// API响应状态码
export const HTTP_STATUS = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// 用户性别
export const GENDER = {
  UNKNOWN: 0,
  MALE: 1,
  FEMALE: 2,
};

export const GENDER_LABEL: Record<number, string> = {
  0: '未知',
  1: '男',
  2: '女',
};

// 文章状态
export const ARTICLE_STATUS = {
  DRAFT: 0,
  PUBLISHED: 1,
};

export const ARTICLE_STATUS_LABEL: Record<number, string> = {
  0: '草稿',
  1: '已发布',
};

// 分页配置
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// 表单验证
export const VALIDATION = {
  MIN_USERNAME_LENGTH: 3,
  MAX_USERNAME_LENGTH: 50,
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 100,
  MAX_NICKNAME_LENGTH: 50,
  MAX_PHONE_LENGTH: 20,
};

// 常用路由路径
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  WRITE: '/write',
  ARTICLE: '/article/:id',
  SEARCH: '/search',
  TAG: '/tag/:name',
  USER: '/user/:id',
};

// 消息类型
export const MESSAGE_TYPE = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// 颜色主题
export const THEME_COLORS = {
  PRIMARY: '#1890ff',
  SUCCESS: '#52c41a',
  WARNING: '#faad14',
  ERROR: '#f5222d',
  INFO: '#1890ff',
};

// 缓存时间（毫秒）
export const CACHE_TIME = {
  SHORT: 5 * 60 * 1000,        // 5分钟
  MEDIUM: 30 * 60 * 1000,      // 30分钟
  LONG: 24 * 60 * 60 * 1000,   // 24小时
};
