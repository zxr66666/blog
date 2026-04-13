# Backend Implementation Guide | 后端实现指南

此文档是对前端需求的详细说明，帮助后端工程师快速了解需要实现的API。

## 📋 目录

1. [数据库表设计](#数据库表设计)
2. [API实现优先级](#api实现优先级)
3. [详细API规范](#详细api规范)
4. [数据验证规则](#数据验证规则)
5. [错误处理](#错误处理)
6. [安全建议](#安全建议)

---

## 数据库表设计

用户已经提供了完整的数据库表设计，位于项目根目录的SQL文件中。

### 核心表关系

```
user (用户)
  ├─ article (文章) 
  │   ├─ article_category (分类关联)
  │   │   └─ category (分类)
  │   ├─ article_tag (标签关联)
  │   │   └─ tag (标签)
  │   ├─ comment (评论)
  │   ├─ like (点赞)
  │   └─ favorite (收藏)
  ├─ follow (关注)
  └─ history (浏览记录)
```

---

## API实现优先级

### 🔴 第一阶段（必须）- MVP功能

这些API是前端当前界面正在使用的，**必须优先实现**：

```
⭐ 认证模块
  POST   /auth/login              - 登录
  POST   /auth/register           - 注册
  GET    /auth/me                 - 获取当前用户

⭐ 文章模块
  GET    /articles/recommended    - 推荐文章列表
  POST   /articles/{id}/like      - 点赞
  DELETE /articles/{id}/like      - 取消点赞

⭐ 用户模块
  GET    /users/{id}              - 获取用户信息
  PUT    /auth/profile            - 更新用户信息
  POST   /auth/avatar             - 上传头像
```

### 🟡 第二阶段（重要）- 扩展功能

```
PUT    /auth/profile             - 个人信息管理
POST   /auth/forgot-password     - 忘记密码
POST   /auth/reset-password      - 重置密码
GET    /articles                 - 文章列表（分页）
POST   /articles/{id}/favorite   - 收藏
DELETE /articles/{id}/favorite   - 取消收藏
```

### 🟢 第三阶段（可选）- 高级功能

```
POST   /articles                 - 创建文章
PUT    /articles/{id}            - 编辑文章
DELETE /articles/{id}            - 删除文章
POST   /users/{id}/follow        - 关注用户
DELETE /users/{id}/follow        - 取消关注
```

---

## 详细API规范

### 认证相关

#### 1. 登录 (POST /auth/login)

**功能**: 用户登录，返回JWT Token和用户信息

**请求体**:
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**响应成功 (200)**:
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
      "avatar": "http://oss.example.com/avatar.jpg",
      "gender": 1,
      "create_time": "2024-01-01 10:00:00",
      "update_time": "2024-01-01 10:00:00"
    }
  }
}
```

**响应失败 (401)**:
```json
{
  "code": 401,
  "message": "用户名或密码错误"
}
```

**实现要点**:
- [ ] 验证用户名和密码
- [ ] 密码应使用bcrypt等加密算法存储
- [ ] 生成JWT token，包含user_id和过期时间（建议7天）
- [ ] 返回完整的用户信息
- [ ] 不要返回密码字段

---

#### 2. 注册 (POST /auth/register)

**功能**: 新用户注册

**请求体**:
```json
{
  "username": "johndoe",
  "password": "password123",
  "nickname": "John Doe",
  "email": "john@example.com"
}
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "注册成功，请登录"
}
```

**响应失败 (400)**:
```json
{
  "code": 400,
  "message": "用户名已存在"  // 或 "邮箱已被注册"
}
```

**实现要点**:
- [ ] 验证用户名长度（3-50）
- [ ] 验证邮箱格式
- [ ] 验证密码长度（≥6）
- [ ] 检查用户名是否已存在（UNIQUE约束）
- [ ] 检查邮箱是否已存在（UNIQUE约束）
- [ ] 对密码使用bcrypt加密存储
- [ ] 记录创建时间和更新时间

---

#### 3. 获取当前用户 (GET /auth/me)

**功能**: 获取当前登录用户的信息

**请求头**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**响应成功 (200)**:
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
    "avatar": "http://oss.example.com/avatar.jpg",
    "gender": 1,
    "create_time": "2024-01-01 10:00:00",
    "update_time": "2024-01-01 10:00:00"
  }
}
```

**响应失败 (401)**:
```json
{
  "code": 401,
  "message": "Token过期或无效"
}
```

**实现要点**:
- [ ] 从JWT token中提取user_id
- [ ] 验证token有效性
- [ ] 查询数据库获取最新用户信息
- [ ] 返回完整的用户信息

---

#### 4. 忘记密码 (POST /auth/forgot-password)

**功能**: 发送密码重置邮件

**请求体**:
```json
{
  "email": "john@example.com"
}
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "重置密码链接已发送到邮箱"
}
```

**实现要点**:
- [ ] 验证邮箱是否存在
- [ ] 生成一次性重置令牌（建议1小时有效期）
- [ ] 发送包含重置链接的邮件
- [ ] 邮件中的链接格式: `https://yourdomain.com/reset-password?token=xxx`

---

#### 5. 重置密码 (POST /auth/reset-password)

**功能**: 使用令牌重置密码

**请求体**:
```json
{
  "token": "reset-token-xxx",
  "newPassword": "newpassword123"
}
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "密码重置成功"
}
```

**实现要点**:
- [ ] 验证重置令牌有效性和过期时间
- [ ] 验证新密码格式
- [ ] 新密码不能与旧密码相同
- [ ] 更新password字段为新密码（加密）
- [ ] 删除或失效化重置令牌

---

#### 6. 更新个人信息 (PUT /auth/profile)

**功能**: 更新用户个人信息

**请求头**:
```
Authorization: Bearer token
```

**请求体**:
```json
{
  "nickname": "新昵称",
  "email": "newemail@example.com",
  "phone": "13900139000",
  "gender": 1
}
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    // 返回更新后的完整用户信息
  }
}
```

**实现要点**:
- [ ] 认证用户（验证token）
- [ ] 只允许用户更新自己的信息
- [ ] 验证邮箱格式
- [ ] 验证手机号格式（可选）
- [ ] 更新update_time字段
- [ ] 不要允许更新username和password字段

---

#### 7. 上传头像 (POST /auth/avatar)

**功能**: 上传并保存用户头像到OSS

**请求头**:
```
Authorization: Bearer token
Content-Type: multipart/form-data
```

**请求体**:
```
file: [图片文件]
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "上传成功",
  "data": {
    "url": "http://oss.example.com/avatar/user_1_avatar.jpg"
  }
}
```

**实现要点**:
- [ ] 认证用户
- [ ] 验证文件类型（jpg/png/gif）
- [ ] 验证文件大小（建议≤5MB）
- [ ] 压缩图片以节省存储空间
- [ ] 上传到OSS或其他云存储
- [ ] 更新user表的avatar字段
- [ ] 返回头像URL

---

### 文章相关

#### 1. 获取推荐文章列表 (GET /articles/recommended)

**功能**: 分页获取推荐文章（首页展示）

**查询参数**:
```
page=1&pageSize=10
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [
      {
        "id": 1,
        "user_id": 1,
        "title": "React最佳实践",
        "content": "文章内容...",
        "cover": "http://oss.example.com/cover.jpg",
        "status": 1,
        "view_count": 1250,
        "like_count": 45,
        "create_time": "2024-01-15 10:30:00",
        "update_time": "2024-01-15 10:30:00",
        "user": {
          "id": 1,
          "username": "johndoe",
          "nickname": "John Doe",
          "avatar": "http://oss.example.com/avatar.jpg"
        },
        "categories": [
          {"id": 1, "name": "前端", "description": "前端技术"}
        ],
        "tags": [
          {"id": 1, "name": "React"}
        ]
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

**实现要点**:
- [ ] 查询状态为"已发布"(status=1)的文章
- [ ] 按照浏览量或创建时间排序
- [ ] 实现分页（limit和offset）
- [ ] 返回作者信息（id、username、nickname、avatar）
- [ ] 返回分类信息（通过article_category表关联）
- [ ] 返回标签信息（通过article_tag表关联）
- [ ] 每条记录的内容字段可以只返回摘要（前200字）以加快响应

---

#### 2. 点赞文章 (POST /articles/{id}/like)

**功能**: 用户点赞一篇文章

**请求头**:
```
Authorization: Bearer token
```

**路径参数**:
```
id: 文章ID
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "点赞成功"
}
```

**实现要点**:
- [ ] 认证用户
- [ ] 验证文章是否存在
- [ ] 检查用户是否已经点赞（通过like表查询）
- [ ] 如果已点赞，返回错误信息
- [ ] 在like表中插入记录 (user_id, article_id)
- [ ] 更新article表的like_count字段

---

#### 3. 取消点赞 (DELETE /articles/{id}/like)

**功能**: 用户取消点赞

**请求头**:
```
Authorization: Bearer token
```

**路径参数**:
```
id: 文章ID
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "已取消点赞"
}
```

**实现要点**:
- [ ] 认证用户
- [ ] 删除like表中的记录 where user_id=? and article_id=?
- [ ] 更新article表的like_count字段
- [ ] 如果用户从未点过赞，返回提示信息即可

---

#### 4. 收藏文章 (POST /articles/{id}/favorite)

**功能**: 用户收藏文章

**请求头**:
```
Authorization: Bearer token
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "收藏成功"
}
```

**实现要点**:
- [ ] 认证用户
- [ ] 检查是否已收藏
- [ ] 在favorite表中插入记录
- [ ] 记录创建时间

---

#### 5. 取消收藏 (DELETE /articles/{id}/favorite)

**功能**: 取消收藏文章

**实现要点**:
- [ ] 删除favorite表记录

---

### 用户相关

#### 1. 获取用户信息 (GET /users/{id})

**功能**: 获取用户公开信息

**路径参数**:
```
id: 用户ID
```

**响应成功 (200)**:
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "username": "johndoe",
    "nickname": "John Doe",
    "avatar": "http://oss.example.com/avatar.jpg",
    "email": "john@example.com",
    "phone": "13800138000",
    "gender": 1,
    "create_time": "2024-01-01 10:00:00"
  }
}
```

**实现要点**:
- [ ] 返回用户的公开信息
- [ ] 不要返回密码

---

## 数据验证规则

| 字段 | 规则 | 错误信息 |
|-----|-----|--------|
| username | 3-50字符，字母/数字/下划线 | "用户名必须是3-50个字符" |
| password | 至少6字符 | "密码至少需要6个字符" |
| email | 有效的邮箱格式 | "邮箱格式不正确" |
| phone | 11位，以1开头 | "手机号格式不正确" |
| title | 不为空，1-255字符 | "标题不能为空且不超过255个字符" |
| content | 不为空 | "文章内容不能为空" |

---

## 错误处理

所有错误响应都应该遵循统一格式：

```json
{
  "code": 400,
  "message": "错误描述信息"
}
```

### 常见错误码

| Code | 含义 | 场景 |
|------|-----|-----|
| 200 | OK | 请求成功 |
| 201 | Created | 创建成功 |
| 400 | Bad Request | 参数错误 |
| 401 | Unauthorized | 未授权/Token过期 |
| 403 | Forbidden | 禁止访问（权限不足） |
| 404 | Not Found | 资源不存在 |
| 409 | Conflict | 资源冲突（如用户名已存在） |
| 500 | Internal Server Error | 服务器错误 |

---

## 安全建议

### 🔐 认证与授权

- [ ] 使用JWT实现无状态认证
- [ ] Token应包含user_id和过期时间
- [ ] Token建议有效期为7天
- [ ] 密码使用bcrypt等强加密算法
- [ ] 敏感操作需要验证当前用户权限

### 🔒 数据安全

- [ ] 启用HTTPS
- [ ] 对敏感字段加密（如密码、手机号）
- [ ] 不要在API响应中返回密码
- [ ] 使用参数化查询防止SQL注入

### ⚠️ CORS配置

前端会发送来自 `http://localhost:5173` 的请求，后端需要配置：

```
Access-Control-Allow-Origin: http://localhost:5173  // 或 *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

### 📝 速率限制

建议对以下操作实施速率限制：
- [ ] 登录尝试（防暴力破解）
- [ ] API请求（防滥用）

---

## 快速切清单

后端工程师在实现API时可以按照以下步骤：

- [ ] 1. 创建数据库表和索引
- [ ] 2. 设计API路由
- [ ] 3. 实现请求参数验证
- [ ] 4. 实现业务逻辑
- [ ] 5. 实现统一的错误处理
- [ ] 6. 配置CORS
- [ ] 7. 使用Postman测试API
- [ ] 8. 与前端数据结构对齐
- [ ] 9. 测试真实场景（如token过期、参数不合法等）
- [ ] 10. 部署到测试环境供前端集成测试

---

## 常见问题

### Q: 数据库中已有的`id`字段需要AUTO_INCREMENT吗？
A: 是的，主键应该设置AUTO_INCREMENT以自动生成唯一ID。

### Q: JSON字段如何处理？
A: 建议将JSON对象分解为单独的表和字段，维护数据规范性。

### Q: 如何处理访问他人的私密信息？
A: 在获取用户信息前检查权限，只允许用户获取自己的完整信息。

### Q: 如何防止重复点赞？
A: 在like表上创建唯一索引 (user_id, article_id)，或在插入前查询检查。

---

**更新时间**: 2024年4月12日  
**版本**: 1.0
