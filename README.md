# Blog 前端项目

一个现代化的博客平台前端应用，类似于CSDN，使用React + TypeScript + Vite构建。

[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0.0-blue?logo=vite)](https://vitejs.dev/)
[![Ant Design](https://img.shields.io/badge/AntDesign-5.11.0-blue?logo=ant-design)](https://ant.design/)

## 功能特性

✨ **用户认证**
- 用户登录/注册
- 密码加密存储
- Token认证机制
- 记住登录状态

📝 **文章管理**
- 发布/编辑/删除文章
- 文章分类和标签
- Markdown内容支持
- 文章封面图

🎯 **首页展示**
- 推荐文章列表
- 热门标签云
- 分页加载
- 实时点赞/收藏

👤 **用户中心**
- 个人信息管理
- 头像上传（OSS）
- 粉丝/关注管理
- 用户统计

💬 **社交互动**
- 文章点赞
- 文章收藏
- 用户关注
- 评论回复（预留）

## 技术栈

### 前端框架
- **React 18.2+** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 快速构建工具

### UI & 样式
- **Ant Design 5.11+** - 组件库
- **CSS Modules** - 样式隔离
- **Ant Design Icons** - 图标库

### 状态管理
- **Redux Toolkit** - 状态管理
- **React-Redux** - Redux与React集成

### 路由 & HTTP
- **React Router 6** - 客户端路由
- **Axios** - HTTP请求库
- **dayjs** - 时间处理

## 快速开始

### 前置要求
- Node.js >= 16
- npm >= 7 或 yarn >= 1.22

### 安装依赖

```bash
cd blog-frontend
npm install
# 或使用 yarn
yarn install
```

### 开发模式

```bash
npm run dev
# 或
yarn dev
```

然后打开浏览器访问 `http://localhost:5173`

### 生产构建

```bash
npm run build
# 或
yarn build
```

### 预览构建结果

```bash
npm run preview
# 或
yarn preview
```

## 项目结构

```
blog-frontend/
├── src/
│   ├── components/           # 通用组件
│   │   ├── Header.tsx        # 顶部导航栏
│   │   └── PrivateRoute.tsx  # 受保护路由
│   ├── pages/               # 页面组件
│   │   ├── Auth.tsx         # 登录/注册页面
│   │   ├── Home.tsx         # 首页
│   │   └── Profile.tsx      # 用户信息页
│   ├── services/            # API服务
│   │   ├── http.ts          # Axios实例配置
│   │   ├── authService.ts   # 认证API
│   │   ├── articleService.ts # 文章API
│   │   └── userService.ts   # 用户API
│   ├── store/               # Redux状态管理
│   │   ├── index.ts         # Store配置
│   │   └── authSlice.ts     # 用户认证状态
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts         # 所有类型定义
│   ├── hooks/               # 自定义hooks
│   │   └── useStore.ts      # Redux hooks封装
│   ├── styles/              # 全局样式
│   │   ├── index.css        # 全局样式
│   │   ├── App.css          # App样式
│   │   ├── Header.module.css
│   │   ├── Auth.module.css
│   │   ├── Home.module.css
│   │   └── Profile.module.css
│   ├── App.tsx              # 主应用组件
│   └── main.tsx             # 应用入口
├── index.html               # HTML入口
├── vite.config.ts           # Vite配置
├── tsconfig.json            # TypeScript配置
├── package.json             # 项目配置
└── API_DOCUMENTATION.md     # API接口文档
```

## 主要页面

### 1. 认证页面 (`/login` & `/register`)
- 统一的认证界面，支持切换登录/注册
- 注册支持：用户名、昵称、邮箱、密码
- 登录支持：记住登录状态
- 忘记密码功能

### 2. 首页 (`/`)
- 展示推荐的博客文章列表
- 文章卡片包含：标题、作者、时间、分类、浏览/点赞数
- 右侧热门标签云
- 点赞/收藏功能
- 分页加载

### 3. 用户信息页 (`/profile`)
- 用户头像显示和上传
- 个人信息编辑（昵称、邮箱、手机、性别）
- 用户统计（粉丝、关注、文章数）
- 信息保存功能

## API集成

前端所有API请求都通过 `/api` 代理到后端服务器。详细的API文档请查看 `API_DOCUMENTATION.md`。

### API配置

在 `vite.config.ts` 中配置：
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

### 认证机制

1. 登录后获得JWT Token
2. Token存储在 `localStorage`
3. 所有API请求自动添加 `Authorization: Bearer {token}` 头
4. Token过期时自动跳转到登录页

## 开发指南

### 添加新页面

1. 在 `src/pages` 创建新组件
2. 在 `App.tsx` 中添加路由
3. 在 `src/styles` 中创建对应的CSS模块文件

### 添加新API服务

1. 在 `src/services` 中创建新的服务文件
2. 在 `src/types/index.ts` 中定义数据类型
3. 在组件中调用服务函数

### 状态管理

使用Redux Toolkit管理全局状态：
```typescript
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { loginSuccess } from '@/store/authSlice';

// 在组件中使用
const dispatch = useAppDispatch();
const { user, isAuthenticated } = useAppSelector(state => state.auth);
```

## 浏览器兼容性

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 环境变量

创建 `.env` 文件（可选）：
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## 性能优化

- 使用code-splitting进行路由级别的代码分割
- 图片懒加载
- 虚拟列表用于长列表渲染
- 防抖/节流处理频繁操作

## 常见问题

### Q: 如何修改API基础地址？
A: 修改 `src/services/http.ts` 中的 `API_BASE_URL` 变量。

### Q: 如何禁用Redux devtools？
A: 在 `src/store/index.ts` 中配置 store 时设置。

### Q: 如何调整Ant Design主题？
A: 在 `vite.config.ts` 中配置less变量。

## 部署

### 构建
```bash
npm run build
```

### 部署到服务器
```bash
# 使用nginx
# 在nginx配置中设置api代理
location /api {
    proxy_pass http://backend-server:8080;
}
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

- 📧 Email: contact@example.com
- 🐦 Twitter: [@example](https://twitter.com/example)

---

**项目维护时间**: 2024年4月12日  
**版本**: v0.1.0  
**最后更新**: 2024年4月12日
