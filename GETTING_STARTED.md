# Blog 前端项目 - 快速启动指南

## 1️⃣ 项目配置

### 环境要求
- Node.js >= 16.x
- npm >= 8.x 或 yarn >= 3.x

### 快速启动

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器
浏览器访问: http://localhost:5173
```

## 2️⃣ 关键文件说明

| 文件/文件夹 | 说明 |
|----------|------|
| `src/pages/` | 页面组件（登录、首页、个人信息等） |
| `src/components/` | 通用组件（导航栏、路由守卫等） |
| `src/services/` | API服务层（认证、文章、用户等） |
| `src/store/` | Redux状态管理 |
| `src/types/` | TypeScript类型定义 |
| `API_DOCUMENTATION.md` | 完整的API接口文档👈 **重要** |

## 3️⃣ 后端对接检查清单

不同后端工程师在实现API时，需要参考以下：

### ✅ 认证相关API
- [ ] `POST /auth/login` - 登录
- [ ] `POST /auth/register` - 注册
- [ ] `GET /auth/me` - 获取当前用户信息
- [ ] `POST /auth/forgot-password` - 忘记密码
- [ ] `POST /auth/reset-password` - 重置密码
- [ ] `PUT /auth/profile` - 更新个人信息
- [ ] `POST /auth/avatar` - 上传头像

### ✅ 文章相关API
- [ ] `GET /articles/recommended` - 推荐文章列表
- [ ] `GET /articles/{id}` - 文章详情
- [ ] `POST /articles` - 创建文章
- [ ] `PUT /articles/{id}` - 更新文章
- [ ] `DELETE /articles/{id}` - 删除文章
- [ ] `GET /articles/user/{userId}` - 用户文章列表
- [ ] `POST /articles/{id}/like` - 点赞
- [ ] `DELETE /articles/{id}/like` - 取消点赞
- [ ] `POST /articles/{id}/favorite` - 收藏
- [ ] `DELETE /articles/{id}/favorite` - 取消收藏

### ✅ 用户相关API
- [ ] `GET /users/{id}` - 用户详情
- [ ] `GET /users` - 用户列表
- [ ] `POST /users/{id}/follow` - 关注用户
- [ ] `DELETE /users/{id}/follow` - 取消关注
- [ ] `GET /users/{id}/followers` - 粉丝列表
- [ ] `GET /users/{id}/following` - 关注列表

## 4️⃣ API响应格式要求

所有API必须返回统一的JSON格式：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

其中：
- `code`: HTTP状态码（200成功，400参数错误，401未授权，404不存在，500服务器错误）
- `message`: 提示信息（字符串）
- `data`: 返回的实际数据（对象、数组或null）

## 5️⃣ 登录流程

```
用户输入用户名/密码 → POST /auth/login → 返回token + user信息
↓
前端保存到localStorage → 跳转到首页
↓
所有请求头自动添加: Authorization: Bearer {token}
```

## 6️⃣ 配置文件修改

### 修改API服务器地址

**文件**: `vite.config.ts`
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://你的后端地址:8080',  // 修改这里
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

### 修改Token过期时间

**文件**: `src/services/http.ts`
检查响应拦截器中的401处理逻辑

## 7️⃣ 开发指南

### 添加新API

1. 在 `src/services/` 中的对应文件添加API函数
2. 在 `src/types/index.ts` 中定义数据类型
3. 在组件中调用

示例：
```typescript
// services/xxx.ts
const newApi = () => axiosInstance.get('/api/path');

// 在组件中使用
import xxxService from '@/services/authService';
const response = await xxxService.newApi();
```

### 显示Loading和Error

```typescript
import { message, Spin } from 'antd';

// 显示加载状态
<Spin spinning={loading} />

// 显示成功/错误提示
message.success('成功信息');
message.error('错误信息');
```

## 8️⃣ 测试数据

### 测试账号
```
用户名: testuser
密码: 123456
```

### 测试API端点
- 登录: POST http://localhost:8080/api/auth/login
- 首页文章: GET http://localhost:8080/api/articles/recommended?page=1&pageSize=10

## 9️⃣ 常见错误排查

### ❌ 跨域错误 (CORS Error)

**原因**: 后端没有正确配置CORS

**解决**: 在后端添加以下响应头

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### ❌ Token过期

**症状**: 自动跳转到登录页

**处理**: 前端会自动清除localStorage并重新登录

### ❌ 404错误

**原因**: API路径不匹配

**检查**: 
1. 确认后端路由是否正确
2. 检查 `API_DOCUMENTATION.md` 中的路径
3. 查看浏览器Network标签

## 🔟 构建和部署

### 生产构建
```bash
npm run build
```

输出文件在 `dist/` 目录

### 使用Apache或Nginx部署

**Nginx配置示例**:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://backend:8080;
    }
}
```

## 📞 获取帮助

- 📖 查看完整API文档: `API_DOCUMENTATION.md`
- 🔍 查看项目README: `README.md`
- 💻 检查浏览器控制台错误
- 🛠️ 检查Network标签查看API请求/响应

---

**⚠️ 重要**: 在开始后端开发前，务必阅读 `API_DOCUMENTATION.md` 中的所有API规范！
