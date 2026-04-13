# Blog 平台 - API 接口文档

## 项目概述

这是一个类似于CSDN的博客平台，支持用户注册、登录、发布文章、文章管理、用户互动等功能。

**环境配置：**
- 前端地址：`http://localhost:5173`
- 后端地址：`http://localhost:8080`
- API基础路径：`http://localhost:8080/api`

---

## 认证相关 API

### 1. 用户登录
**请求方式:** `POST`  
**API路径:** `/api/auth/login`  
**描述:** 用户使用用户名和密码进行登录

**请求参数:**
```json
{
  "username": "string",  // 必填：用户名
  "password": "string"   // 必填：密码（应该是明文，后端进行加密验证）
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "johndoe",
      "nickname": "John Doe",
      "email": "john@example.com",
      "phone": "13800138000",
      "avatar": "http://example.com/avatar.jpg",
      "gender": 1,
      "create_time": "2024-01-01 10:00:00",
      "update_time": "2024-01-01 10:00:00"
    }
  }
}
```

**错误响应 (401):**
```json
{
  "code": 401,
  "message": "用户名或密码错误"
}
```

---

### 2. 用户注册
**请求方式:** `POST`  
**API路径:** `/api/auth/register`  
**描述:** 新用户注册

**请求参数:**
```json
{
  "username": "string",        // 必填：用户名，3-50个字符
  "password": "string",        // 必填：密码，至少6个字符
  "nickname": "string",        // 必填：昵称
  "email": "string"           // 必填：邮箱地址
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "注册成功，请登录"
}
```

**错误响应:**
```json
{
  "code": 400,
  "message": "用户名已存在/邮箱已存在"
}
```

---

### 3. 获取当前用户信息
**请求方式:** `GET`  
**API路径:** `/api/auth/me`  
**描述:** 获取当前登录用户的信息  
**Authorization:** 需要 Bearer Token

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "username": "johndoe",
    "nickname": "John Doe",
    "email": "john@example.com",
    "phone": "13800138000",
    "avatar": "http://example.com/avatar.jpg",
    "gender": 1,
    "create_time": "2024-01-01 10:00:00",
    "update_time": "2024-01-01 10:00:00"
  }
}
```

---

### 4. 忘记密码
**请求方式:** `POST`  
**API路径:** `/api/auth/forgot-password`  
**描述:** 根据邮箱发送密码重置链接

**请求参数:**
```json
{
  "email": "string"  // 必填：注册邮箱
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "重置密码链接已发送到邮箱"
}
```

---

### 5. 重置密码
**请求方式:** `POST`  
**API路径:** `/api/auth/reset-password`  
**描述:** 使用重置密码令牌重置密码

**请求参数:**
```json
{
  "token": "string",           // 必填：重置令牌（从邮件链接中获取）
  "newPassword": "string"      // 必填：新密码
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "密码重置成功"
}
```

---

### 6. 更新个人信息
**请求方式:** `PUT`  
**API路径:** `/api/auth/profile`  
**描述:** 更新用户个人信息  
**Authorization:** 需要 Bearer Token

**请求参数:**
```json
{
  "nickname": "string",    // 选填：昵称
  "email": "string",       // 选填：邮箱
  "phone": "string",       // 选填：手机号
  "avatar": "string",      // 选填：头像URL
  "gender": "number"       // 选填：性别 0=未知 1=男 2=女
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    // 返回更新后的用户信息
  }
}
```

---

### 7. 上传头像
**请求方式:** `POST`  
**API路径:** `/api/auth/avatar`  
**描述:** 上传用户头像（使用OSS）  
**Authorization:** 需要 Bearer Token  
**Content-Type:** `multipart/form-data`

**请求参数:**
```
- file: File  // 必填：图片文件
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "上传成功",
  "data": {
    "url": "http://oss.example.com/avatar/xxx.jpg"
  }
}
```

---

### 8. 登出
**请求方式:** `POST`  
**API路径:** `/api/auth/logout`  
**描述:** 用户登出  
**Authorization:** 需要 Bearer Token

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "登出成功"
}
```

---

## 文章相关 API

### 1. 获取推荐文章列表
**请求方式:** `GET`  
**API路径:** `/api/articles/recommended`  
**描述:** 分页获取推荐的文章列表

**查询参数:**
```
- page: number         // 必填：页码，从1开始
- pageSize: number     // 必填：每页数量，建议10-20
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [
      {
        "id": 1,
        "user_id": 1,
        "title": "React 最佳实践",
        "content": "长文章内容...",
        "cover": "http://example.com/cover.jpg",
        "status": 1,
        "view_count": 1250,
        "like_count": 45,
        "create_time": "2024-01-15 10:30:00",
        "update_time": "2024-01-15 10:30:00",
        "user": {
          "id": 1,
          "username": "johndoe",
          "nickname": "John Doe",
          "avatar": "http://example.com/avatar.jpg"
        },
        "categories": [
          {
            "id": 1,
            "name": "前端",
            "description": "前端技术"
          }
        ],
        "tags": [
          {
            "id": 1,
            "name": "React"
          }
        ]
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### 2. 获取文章详情
**请求方式:** `GET`  
**API路径:** `/api/articles/{id}`  
**描述:** 获取单个文章的详细信息

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "React 最佳实践",
    "content": "完整文章内容...",
    "cover": "http://example.com/cover.jpg",
    "status": 1,
    "view_count": 1250,
    "like_count": 45,
    "create_time": "2024-01-15 10:30:00",
    "update_time": "2024-01-15 10:30:00",
    "user": {
      "id": 1,
      "username": "johndoe",
      "nickname": "John Doe",
      "avatar": "http://example.com/avatar.jpg"
    },
    "categories": [],
    "tags": []
  }
}
```

---

### 3. 创建文章
**请求方式:** `POST`  
**API路径:** `/api/articles`  
**描述:** 创建新文章  
**Authorization:** 需要 Bearer Token

**请求参数:**
```json
{
  "title": "string",           // 必填：文章标题
  "content": "string",         // 必填：文章内容（支持Markdown）
  "cover": "string",           // 选填：封面图URL
  "status": "number",          // 必填：状态 0=草稿 1=发布
  "category_ids": [1, 2],      // 选填：分类ID数组
  "tag_ids": [1, 2, 3]         // 选填：标签ID数组
}
```

**成功响应 (201):**
```json
{
  "code": 201,
  "message": "创建成功",
  "data": {
    "id": 100,
    "user_id": 1,
    "title": "新文章",
    "content": "内容",
    "cover": "url",
    "status": 1,
    "view_count": 0,
    "like_count": 0,
    "create_time": "2024-01-20 10:00:00",
    "update_time": "2024-01-20 10:00:00"
  }
}
```

---

### 4. 更新文章
**请求方式:** `PUT`  
**API路径:** `/api/articles/{id}`  
**描述:** 更新文章内容  
**Authorization:** 需要 Bearer Token（只能更新自己的文章）

**路径参数:**
- id: number  // 文章ID

**请求参数:**
```json
{
  "title": "string",           // 选填：文章标题
  "content": "string",         // 选填：文章内容
  "cover": "string",           // 选填：封面图URL
  "status": "number"           // 选填：状态
}
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "更新成功",
  "data": { /* 更新后的文章信息 */ }
}
```

---

### 5. 删除文章
**请求方式:** `DELETE`  
**API路径:** `/api/articles/{id}`  
**描述:** 删除文章  
**Authorization:** 需要 Bearer Token（只能删除自己的文章）

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "删除成功"
}
```

---

### 6. 获取用户的文章列表
**请求方式:** `GET`  
**API路径:** `/api/articles/user/{userId}`  
**描述:** 获取指定用户的文章列表

**路径参数:**
- userId: number  // 用户ID

**查询参数:**
```
- page: number      // 必填
- pageSize: number  // 必填
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [ /* 文章数组 */ ],
    "total": 50,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### 7. 点赞文章
**请求方式:** `POST`  
**API路径:** `/api/articles/{id}/like`  
**描述:** 点赞一篇文章  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "点赞成功"
}
```

---

### 8. 取消点赞文章
**请求方式:** `DELETE`  
**API路径:** `/api/articles/{id}/like`  
**描述:** 取消点赞  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "已取消点赞"
}
```

---

### 9. 收藏文章
**请求方式:** `POST`  
**API路径:** `/api/articles/{id}/favorite`  
**描述:** 收藏文章  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "收藏成功"
}
```

---

### 10. 取消收藏
**请求方式:** `DELETE`  
**API路径:** `/api/articles/{id}/favorite`  
**描述:** 取消收藏  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 文章ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "已取消收藏"
}
```

---

## 用户相关 API

### 1. 获取用户详情
**请求方式:** `GET`  
**API路径:** `/api/users/{id}`  
**描述:** 获取用户公开信息

**路径参数:**
- id: number  // 用户ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "username": "johndoe",
    "nickname": "John Doe",
    "avatar": "http://example.com/avatar.jpg",
    "email": "john@example.com",
    "phone": "13800138000",
    "gender": 1,
    "create_time": "2024-01-01 10:00:00"
  }
}
```

---

### 2. 获取用户列表
**请求方式:** `GET`  
**API路径:** `/api/users`  
**描述:** 分页获取用户列表

**查询参数:**
```
- page: number      // 必填
- pageSize: number  // 必填
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [ /* 用户数组 */ ],
    "total": 500,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### 3. 关注用户
**请求方式:** `POST`  
**API路径:** `/api/users/{id}/follow`  
**描述:** 关注某个用户  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 要关注的用户ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "已关注"
}
```

---

### 4. 取消关注
**请求方式:** `DELETE`  
**API路径:** `/api/users/{id}/follow`  
**描述:** 取消关注用户  
**Authorization:** 需要 Bearer Token

**路径参数:**
- id: number  // 用户ID

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "已取消关注"
}
```

---

### 5. 获取粉丝列表
**请求方式:** `GET`  
**API路径:** `/api/users/{id}/followers`  
**描述:** 获取用户粉丝列表

**路径参数:**
- id: number  // 用户ID

**查询参数:**
```
- page: number      // 必填
- pageSize: number  // 必填
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [ /* 用户数组 */ ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### 6. 获取关注列表
**请求方式:** `GET`  
**API路径:** `/api/users/{id}/following`  
**描述:** 获取用户的关注列表

**路径参数:**
- id: number  // 用户ID

**查询参数:**
```
- page: number      // 必填
- pageSize: number  // 必填
```

**成功响应 (200):**
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [ /* 用户数组 */ ],
    "total": 50,
    "page": 1,
    "pageSize": 10
  }
}
```

---

## 错误码说明

| 错误码 | 说明 |
|-------|------|
| 200 | 请求成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未授权/Token过期 |
| 403 | 禁止访问（权限不足） |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
| 502 | 网关错误 |
| 503 | 服务不可用 |

---

## 请求/响应通用约束

### 请求头
```
Content-Type: application/json
Authorization: Bearer {token}  // 需要认证的请求必填
```

### 响应格式
所有API响应都遵循以下统一格式：
```json
{
  "code": 200,
  "message": "描述信息",
  "data": {}  // 根据不同API返回不同数据
}
```

### Token说明
- Token由登录接口返回
- 在需要认证的请求中，使用 `Authorization: Bearer {token}` 格式
- Token有效期建议：7天（可配置）
- Token过期后会返回 401 错误，前端应清除本地数据并跳转到登录页

---

## 分页说明

分页列表响应格式：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [],          // 数据数组
    "total": 100,         // 总数量
    "page": 1,           // 当前页码
    "pageSize": 10       // 每页数量
  }
}
```

分页计算：
- 总页数 = ceil(total / pageSize)
- offset = (page - 1) * pageSize

---

## 前端本地存储设计

前端使用 `localStorage` 存储以下数据：
```javascript
// 用户信息
localStorage.setItem('user', JSON.stringify(userObject));

// JWT Token
localStorage.setItem('token', tokenString);

// 登出时清除
localStorage.clear();
```

---

## 调试建议

1. 使用 Postman 或 Insomnia 进行API测试
2. 在浏览器开发者工具中查看Network标签
3. 使用 `console.log` 查看前端状态
4. 后端需要记录详细的请求/响应日志用于调试

---

**最后更新:** 2024年4月12日  
**API版本:** v1.0
