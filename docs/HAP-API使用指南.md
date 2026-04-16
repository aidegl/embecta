# 英佰达小程序 - HAP API 使用指南

## 1. 基础配置

### 1.1 API 凭证

```javascript
const HAP_CONFIG = {
  appkey: '待申请',                    // HAP 应用密钥
  sign: '待申请',                      // HAP 签名
  baseUrl: 'https://api.mingdao.com'  // API 地址
};
```

### 1.2 请求头

```javascript
const headers = {
  'Content-Type': 'application/json',
  'HAP-Appkey': HAP_CONFIG.appkey,
  'HAP-Sign': HAP_CONFIG.sign
};
```

### 1.3 工作表 ID ⭐ 已更新

```javascript
const WORKSHEET_ID = {
  // 组织架构
  users: '待获取',              // 用户表
  org_relations: '待获取',      // 组织关系表 ⭐ 新增
  
  // 任务管理
  tasks: '待获取',              // 任务表 ⭐ 新增
  task_comments: '待获取',      // 任务评论表 ⭐ 新增
  
  // 业务数据
  customers: '待获取',          // 客户表
  contacts: '待获取',           // 联系人表
  projects: '待获取',           // 项目表
  voice_records: '待获取',      // 语音记录表
  visits: '待获取',             // 拜访记录表
  reviews: '待获取',            // 复盘表
  scripts: '待获取',            // 话术表
  script_categories: '待获取'   // 话术分类表
};
```

### 1.4 字段 ID 速查表 ⭐ 重要

> 创建 HAP 工作表后，需要获取并填写以下字段 ID

---

#### 用户表 (users) ⭐ 已更新

| 字段名 | 字段 ID | 类型 | 说明 |
|-------|---------|------|------|
| openid | 待填写 | 文本 | 微信 openid |
| nickname | 待填写 | 文本 | 用户昵称 |
| avatar | 待填写 | 附件 | 用户头像 |
| phone | 待填写 | 电话 | 手机号 |
| department | 待填写 | 单选 | 部门 |
| role | 待填写 | 单选 | 角色（销售代表/销售经理/管理员） |
| **manager_id** | 待填写 | 关联(用户) | **直接上级 ⭐ 新增** |
| total_visits | 待填写 | 数值 | 累计拜访次数 |
| **total_tasks_completed** | 待填写 | 数值 | **累计完成任务数 ⭐ 新增** |
| created_at | 待填写 | 日期时间 | 注册时间 |

---

#### 组织关系表 (org_relations) ⭐ 新增

| 字段名 | 字段 ID | 类型 | 说明 |
|-------|---------|------|------|
| manager_id | 待填写 | 关联(用户) | 上级用户 |
| subordinate_id | 待填写 | 关联(用户) | 下属用户 |
| level | 待填写 | 数值 | 层级（1=直接下属） |
| created_at | 待填写 | 日期时间 | 建立时间 |

---

#### 任务表 (tasks) ⭐ 新增

| 字段名 | 字段 ID | 类型 | 说明 |
|-------|---------|------|------|
| title | 待填写 | 文本 | 任务标题 |
| description | 待填写 | 多行文本 | 任务描述 |
| assignee_id | 待填写 | 关联(用户) | 任务负责人 |
| creator_id | 待填写 | 关联(用户) | 创建者 |
| project_id | 待填写 | 关联(项目) | 关联项目（可选） |
| customer_id | 待填写 | 关联(客户) | 关联客户（可选） |
| type | 待填写 | 单选 | 类型（拜访/文档/跟进/其他） |
| status | 待填写 | 单选 | 状态（未开始/进行中/已完成/已取消） |
| progress | 待填写 | 数值 | 进度百分比（0-100） |
| priority | 待填写 | 单选 | 优先级（高/中/低） |
| due_date | 待填写 | 日期 | 截止日期 |
| completed_at | 待填写 | 日期时间 | 完成时间 |
| created_at | 待填写 | 日期时间 | 创建时间 |

---

#### 任务评论表 (task_comments) ⭐ 新增

| 字段名 | 字段 ID | 类型 | 说明 |
|-------|---------|------|------|
| task_id | 待填写 | 关联(任务) | 关联任务 |
| user_id | 待填写 | 关联(用户) | 评论人 |
| content | 待填写 | 多行文本 | 评论内容 |
| created_at | 待填写 | 日期时间 | 评论时间 |

---

#### 项目表 (projects) ⭐ 已更新

| 字段名 | 字段 ID | 类型 | 说明 |
|-------|---------|------|------|
| name | 待填写 | 文本 | 项目名称 |
| customer_id | 待填写 | 关联(客户) | 客户 |
| owner_id | 待填写 | 关联(用户) | 负责销售 |
| status | 待填写 | 单选 | 状态 |
| amount | 待填写 | 数值 | 预估金额 |
| probability | 待填写 | 数值 | 成功概率 |
| products | 待填写 | 多行文本 | 涉及产品 |
| **task_count** | 待填写 | 数值 | **关联任务数 ⭐ 新增** |
| **task_completed** | 待填写 | 数值 | **已完成任务数 ⭐ 新增** |
| next_action | 待填写 | 文本 | 下一步行动 |
| next_action_date | 待填写 | 日期 | 下一步日期 |
| created_at | 待填写 | 日期时间 | 创建时间 |
| updated_at | 待填写 | 日期时间 | 更新时间 |

---

#### 其他表（客户、语音、拜访、复盘、话术）

详见原文档第 1.4 节。

---

### 1.5 单选字段 Option Key 映射表 ⭐ 重要

```javascript
// 角色类型
const ROLE_KEYS = {
  '销售代表': '待获取',
  '销售经理': '待获取',
  '管理员': '待获取'
};

// 任务状态
const TASK_STATUS_KEYS = {
  '未开始': '待获取',
  '进行中': '待获取',
  '已完成': '待获取',
  '已取消': '待获取'
};

// 任务类型
const TASK_TYPE_KEYS = {
  '拜访': '待获取',
  '文档': '待获取',
  '跟进': '待获取',
  '其他': '待获取'
};

// 任务优先级
const TASK_PRIORITY_KEYS = {
  '高': '待获取',
  '中': '待获取',
  '低': '待获取'
};

// 项目状态
const PROJECT_STATUS_KEYS = {
  '初次接触': '待获取',
  '需求确认': '待获取',
  '方案报价': '待获取',
  '商务谈判': '待获取',
  '签约成交': '待获取',
  '暂停跟进': '待获取',
  '项目失败': '待获取'
};
```

---

## 2. API 端点与 HTTP 方法

| 操作 | 方法 | 端点 |
|-----|------|------|
| 查询记录列表 | POST | `/v3/app/worksheets/{worksheetId}/rows/list` |
| 获取单条记录 | GET | `/v3/app/worksheets/{worksheetId}/rows/{rowId}` |
| 创建记录 | POST | `/v3/app/worksheets/{worksheetId}/rows` |
| 更新记录 | **PATCH** | `/v3/app/worksheets/{worksheetId}/rows/{rowId}` |
| 删除记录 | DELETE | `/v3/app/worksheets/{worksheetId}/rows/{rowId}` |
| 获取工作表结构 | GET | `/v3/app/worksheets/{worksheetId}` |

### ⚠️ 重要：更新记录必须用 PATCH，不是 PUT！

---

## 3. 查询记录

### 3.1 基础查询

```javascript
const result = await request(`/v3/app/worksheets/${worksheetId}/rows/list`, 'POST', {
  pageIndex: 1,
  pageSize: 20
});
```

### 3.2 筛选操作符

| 操作符 | 说明 | value 格式 |
|-------|------|-----------|
| `eq` | 等于 | `["值"]` |
| `ne` | 不等于 | `["值"]` |
| `gt` | 大于 | `["值"]` |
| `gte` | 大于等于 | `["值"]` |
| `lt` | 小于 | `["值"]` |
| `lte` | 小于等于 | `["值"]` |
| `contains` | 包含 | `["值"]` |
| `in` | 在...中 | `["值1", "值2"]` |
| `belongsto` | 关联字段筛选 | `["记录ID"]` |

---

## 4. 任务管理接口 ⭐ 新增

### 4.1 查询用户任务

```javascript
// 获取用户的所有任务
async function getUserTasks(userId, status = '') {
  const children = [{
    type: 'condition',
    field: 'assignee_id字段ID',
    operator: 'belongsto',
    value: [userId]
  }];
  
  if (status) {
    children.push({
      type: 'condition',
      field: 'status字段ID',
      operator: 'eq',
      value: [TASK_STATUS_KEYS[status]]
    });
  }
  
  return getRows(WORKSHEET_ID.tasks, {
    filter: { type: 'group', logic: 'AND', children },
    sorts: [{ field: 'due_date', isAsc: true }, { field: 'priority', isAsc: false }]
  });
}

// 获取今日待办任务
async function getTodayTasks(userId) {
  const today = new Date().toISOString().split('T')[0];
  
  return getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'group',
      logic: 'AND',
      children: [
        { type: 'condition', field: 'assignee_id字段ID', operator: 'belongsto', value: [userId] },
        { type: 'condition', field: 'status字段ID', operator: 'ne', value: [TASK_STATUS_KEYS['已完成'], TASK_STATUS_KEYS['已取消']] },
        { type: 'condition', field: 'due_date字段ID', operator: 'lte', value: [today] }
      ]
    },
    sorts: [{ field: 'priority', isAsc: false }]
  });
}

// 获取任务统计
async function getTaskStats(userId) {
  // 待完成任务数
  const pending = await getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'group',
      logic: 'AND',
      children: [
        { type: 'condition', field: 'assignee_id字段ID', operator: 'belongsto', value: [userId] },
        { type: 'condition', field: 'status字段ID', operator: 'in', value: [TASK_STATUS_KEYS['未开始'], TASK_STATUS_KEYS['进行中']] }
      ]
    },
    pageSize: 1
  });
  
  // 已完成任务数（本月）
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
  const completed = await getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'group',
      logic: 'AND',
      children: [
        { type: 'condition', field: 'assignee_id字段ID', operator: 'belongsto', value: [userId] },
        { type: 'condition', field: 'status字段ID', operator: 'eq', value: [TASK_STATUS_KEYS['已完成']] },
        { type: 'condition', field: 'completed_at字段ID', operator: 'gte', value: [monthStart] }
      ]
    },
    pageSize: 100
  });
  
  return {
    pending: pending.data?.rows?.length || 0,
    completedMonth: completed.data?.rows?.length || 0
  };
}
```

### 4.2 创建任务

```javascript
async function createTask(data, userId) {
  return createRow(WORKSHEET_ID.tasks, {
    'title字段ID': data.title,
    'description字段ID': data.description,
    'assignee_id字段ID': [data.assigneeId || userId],
    'creator_id字段ID': [userId],
    'project_id字段ID': data.projectId ? [data.projectId] : [],
    'customer_id字段ID': data.customerId ? [data.customerId] : [],
    'type字段ID': [TASK_TYPE_KEYS[data.type || '其他']],
    'status字段ID': [TASK_STATUS_KEYS['未开始']],
    'progress字段ID': 0,
    'priority字段ID': [TASK_PRIORITY_KEYS[data.priority || '中']],
    'due_date字段ID': data.dueDate,
    'created_at字段ID': new Date().toISOString()
  });
}
```

### 4.3 更新任务进度

```javascript
async function updateTaskProgress(taskId, progress, status = null) {
  const data = {
    'progress字段ID': progress,
  };
  
  // 进度100%时自动标记完成
  if (progress >= 100) {
    data['status字段ID'] = [TASK_STATUS_KEYS['已完成']];
    data['completed_at字段ID'] = new Date().toISOString();
  } else if (status) {
    data['status字段ID'] = [TASK_STATUS_KEYS[status]];
  }
  
  return updateRow(WORKSHEET_ID.tasks, taskId, data);
}
```

### 4.4 获取项目下的任务

```javascript
async function getProjectTasks(projectId) {
  return getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'condition',
      field: 'project_id字段ID',
      operator: 'belongsto',
      value: [projectId]
    },
    sorts: [{ field: 'created_at', isAsc: true }]
  });
}

// 计算项目任务进度
async function getProjectTaskProgress(projectId) {
  const tasks = await getProjectTasks(projectId);
  const rows = tasks.data?.rows || [];
  
  const total = rows.length;
  const completed = rows.filter(r => r['status字段ID']?.[0]?.value === '已完成').length;
  
  return {
    total,
    completed,
    progress: total > 0 ? Math.round((completed / total) * 100) : 0
  };
}
```

---

## 5. 组织权限接口 ⭐ 新增

### 5.1 查询下属列表

```javascript
// 获取直接下属
async function getSubordinates(managerId) {
  const relations = await getRows(WORKSHEET_ID.org_relations, {
    filter: {
      type: 'group',
      logic: 'AND',
      children: [
        { type: 'condition', field: 'manager_id字段ID', operator: 'belongsto', value: [managerId] },
        { type: 'condition', field: 'level字段ID', operator: 'eq', value: ['1'] }
      ]
    }
  });
  
  // 提取下属 ID
  const subordinateIds = relations.data?.rows?.map(r => r['subordinate_id字段ID']?.[0]?.sid) || [];
  
  // 批量获取用户详情
  if (subordinateIds.length > 0) {
    return getRows(WORKSHEET_ID.users, {
      filter: {
        type: 'condition',
        field: 'rowid',
        operator: 'in',
        value: subordinateIds
      }
    });
  }
  return { success: true, data: { rows: [] } };
}
```

### 5.2 查询下属任务

```javascript
// 获取所有下属的任务
async function getSubordinateTasks(managerId) {
  // 1. 先获取下属列表
  const subordinates = await getSubordinates(managerId);
  const subordinateIds = subordinates.data?.rows?.map(r => r.rowid) || [];
  
  if (subordinateIds.length === 0) {
    return { success: true, data: { rows: [] } };
  }
  
  // 2. 查询下属的任务
  return getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'condition',
      field: 'assignee_id字段ID',
      operator: 'belongsto',
      value: subordinateIds  // 可以传多个 ID
    },
    sorts: [{ field: 'due_date', isAsc: true }]
  });
}
```

### 5.3 查询下属项目

```javascript
async function getSubordinateProjects(managerId) {
  const subordinates = await getSubordinates(managerId);
  const subordinateIds = subordinates.data?.rows?.map(r => r.rowid) || [];
  
  if (subordinateIds.length === 0) {
    return { success: true, data: { rows: [] } };
  }
  
  return getRows(WORKSHEET_ID.projects, {
    filter: {
      type: 'condition',
      field: 'owner_id字段ID',
      operator: 'belongsto',
      value: subordinateIds
    },
    sorts: [{ field: 'updated_at', isAsc: false }]
  });
}
```

### 5.4 团队数据统计

```javascript
async function getTeamStats(managerId) {
  const subordinates = await getSubordinates(managerId);
  const subordinateIds = subordinates.data?.rows?.map(r => r.rowid) || [];
  
  // 团队任务统计
  const tasks = await getRows(WORKSHEET_ID.tasks, {
    filter: {
      type: 'condition',
      field: 'assignee_id字段ID',
      operator: 'belongsto',
      value: subordinateIds
    },
    pageSize: 100
  });
  
  const taskRows = tasks.data?.rows || [];
  const pendingTasks = taskRows.filter(r => 
    ['未开始', '进行中'].includes(r['status字段ID']?.[0]?.value)
  ).length;
  
  // 团队项目统计
  const projects = await getRows(WORKSHEET_ID.projects, {
    filter: {
      type: 'condition',
      field: 'owner_id字段ID',
      operator: 'belongsto',
      value: subordinateIds
    },
    pageSize: 100
  });
  
  const projectRows = projects.data?.rows || [];
  const activeProjects = projectRows.filter(r => 
    !['签约成交', '项目失败'].includes(r['status字段ID']?.[0]?.value)
  ).length;
  
  return {
    teamSize: subordinateIds.length,
    pendingTasks,
    activeProjects
  };
}
```

---

## 6. 字段类型处理

### 6.1 文本字段

```javascript
// 写入
{ '字段ID': '文本内容' }

// 读取
const text = row['字段ID'] || '';
```

### 6.2 数值字段

```javascript
// 写入：传数字类型
{ '字段ID': 100 }

// 读取：返回字符串，需要转换
const num = parseInt(row['字段ID']) || 0;
```

### 6.3 单选字段 ⭐ 重要

```javascript
// 写入：必须用选项 key（UUID），且是数组格式
{ '字段ID': ['选项key-uuid'] }

// 读取：返回对象数组
const value = row['字段ID']?.[0]?.value || '';
const key = row['字段ID']?.[0]?.key || '';
```

### 6.4 关联字段 ⭐ 重要

```javascript
// 写入：传记录 ID 数组
{ '字段ID': ['关联记录的rowid'] }

// 读取：返回对象数组
const relatedId = row['字段ID']?.[0]?.sid || '';
const relatedName = row['字段ID']?.[0]?.name || '';

// 筛选：必须使用 belongsto 操作符
{
  type: 'condition',
  field: 'assignee_id字段ID',
  operator: 'belongsto',  // ⚠️ 不是 eq
  value: ['用户ID']
}
```

### 6.5 附件字段

```javascript
// 图片 URL 优先使用缩略图
const imageUrl = row['avatar']?.[0]?.large_thumbnail_full_path ||
                 row['avatar']?.[0]?.downloadUrl || '';

// 音频文件使用 downloadUrl
const audioUrl = row['audio_url']?.[0]?.downloadUrl || '';
```

---

## 7. 创建记录

### 7.1 通用创建

```javascript
const result = await request(`/v3/app/worksheets/${worksheetId}/rows`, 'POST', {
  fields: [
    { id: '字段ID', value: '值' },
    { id: '单选字段', value: ['选项key'] },
    { id: '关联字段', value: ['记录ID'] }
  ],
  triggerWorkflow: true
});

// 返回结果
// result.data.rowid = '新记录ID'
```

### 7.2 创建项目示例

```javascript
async function createProject(data, userId) {
  return createRow(WORKSHEET_ID.projects, {
    'name字段ID': data.name,
    'customer_id字段ID': [data.customerId],
    'owner_id字段ID': [userId],
    'status字段ID': [PROJECT_STATUS_KEYS['初次接触']],
    'amount字段ID': data.amount,
    'created_at字段ID': new Date().toISOString()
  });
}
```

---

## 8. 更新记录

```javascript
// ⚠️ 必须用 PATCH，不能用 PUT
const result = await request(
  `/v3/app/worksheets/${worksheetId}/rows/${rowId}`,
  'PATCH',
  {
    fields: [{ id: '字段ID', value: '新值' }],
    triggerWorkflow: false
  }
);
```

---

## 9. 封装示例

### 9.1 通用请求函数

```javascript
// miniprogram/utils/api.js
function request(endpoint, method = 'GET', data = null) {
  return new Promise((resolve) => {
    wx.request({
      url: `${HAP_CONFIG.baseUrl}${endpoint}`,
      method,
      header: {
        'Content-Type': 'application/json',
        'HAP-Appkey': HAP_CONFIG.appkey,
        'HAP-Sign': HAP_CONFIG.sign
      },
      data: data || {},
      success: (res) => {
        if (res.data.success) {
          resolve(res.data);
        } else {
          resolve({ success: false, error_msg: res.data.error_msg, data: null });
        }
      },
      fail: (err) => {
        resolve({ success: false, error_msg: err.errMsg, data: null });
      }
    });
  });
}
```

### 9.2 查询记录列表

```javascript
async function getRows(worksheetId, options = {}) {
  const { filter, sorts, pageIndex = 1, pageSize = 20 } = options;
  const requestBody = { pageIndex, pageSize };
  if (filter) requestBody.filter = filter;
  if (sorts) requestBody.sorts = sorts;

  return request(`/v3/app/worksheets/${worksheetId}/rows/list`, 'POST', requestBody);
}
```

### 9.3 创建记录

```javascript
async function createRow(worksheetId, data, triggerWorkflow = true) {
  const fields = Object.entries(data).map(([id, value]) => ({ id, value }));
  return request(`/v3/app/worksheets/${worksheetId}/rows`, 'POST', { fields, triggerWorkflow });
}
```

### 9.4 更新记录

```javascript
async function updateRow(worksheetId, rowId, data, triggerWorkflow = true) {
  const fields = Object.entries(data).map(([id, value]) => ({ id, value }));
  return request(`/v3/app/worksheets/${worksheetId}/rows/${rowId}`, 'PATCH', { fields, triggerWorkflow });
}
```

---

## 10. 常见错误

### 10.1 405 Method Not Allowed

**原因**：更新记录用了 PUT 方法

**解决**：改用 PATCH 方法

### 10.2 筛选无结果

**原因**：单选字段用了显示文本而不是 key

```javascript
// ❌ 错误
{ field: 'status', operator: 'eq', value: ['未开始'] }

// ✅ 正确
{ field: 'status', operator: 'eq', value: [TASK_STATUS_KEYS['未开始']] }
```

### 10.3 关联字段筛选失败

**原因**：关联字段用了 eq 操作符

```javascript
// ❌ 错误
{ field: 'assignee_id', operator: 'eq', value: ['用户ID'] }

// ✅ 正确
{ field: 'assignee_id', operator: 'belongsto', value: ['用户ID'] }
```

---

## 11. 快速参考卡片

| 字段类型 | 写入格式 | 读取格式 |
|---------|---------|---------|
| 文本 | `"值"` | `"值"` |
| 数值 | `100` | `"100"` (字符串) |
| 单选 | `["key"]` | `[{key, value}]` |
| 关联 | `["rowid"]` | `[{sid, name}]` |
| 附件 | `[{url, name}]` | `[{downloadUrl, large_thumbnail_full_path}]` |
| 日期 | `"2026-01-01T00:00:00Z"` | `"2026-01-01T00:00:00Z"` |

**记住：**
- 更新用 **PATCH**，不是 PUT
- 单选筛选用 **key**，不是显示文本
- 关联字段筛选用 **belongsto**，不是 eq
- 单选字段写入必须是 **数组格式** `["key"]`
- 图片优先用 **large_thumbnail_full_path**（缩略图性能更好）

---

*最后更新: 2026-04-14*
*新增内容: 任务管理接口、组织权限接口、工作表ID更新*