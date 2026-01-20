# 临床药师会诊记录工具 - 产品需求文档 (PRD)

**项目代号：** ConsultationTracker
**版本：** V1.0
**创建日期：** 2026-01-18
**产品设计师：** Claude Code
**目标用户：** 临床药师

---

## 产品概览

### 核心目标 (Mission)
一款专为临床药师设计的极简会诊记录工具，帮助药师高效追踪日常工作，自动生成专业报告，成为年终工作量证明和流程优化的数据支撑。

### 用户画像 (Persona)
**目标用户：** 临床药师
- **核心痛点：**
  1. 会诊工作量大，缺乏系统化记录工具
  2. 工作总结依赖手工整理，耗时且易遗漏
  3. 年终工作量统计困难，缺乏数据支撑
  4. 工作流程优化缺乏客观数据参考

---

## 产品路线图

### V1: 最小可行产品 (MVP)
**开发周期：** 2-3个月
**目标：** 快速验证核心价值，上线基础功能

#### 核心功能
1. ✅ **会诊记录模块**
   - 日期选择（默认今天，可修改）
   - 科室选择（下拉菜单，固定列表，20个科室）
   - 患者编号输入（必填）
   - 患者年龄输入（必填）
   - 会诊要点（多行文本框，必填）
   - 会诊类型选择（单选：普通会诊/多学科会诊/MDT）

2. ✅ **历史记录模块**
   - 列表视图显示所有记录
   - 按日期倒序排列
   - 记录详情查看
   - 记录编辑/删除功能

3. ✅ **统计报告模块**
   - **每周报告**（每周五自动生成）
     - 本周会诊总数量
     - 各类型会诊数量统计
     - 简单柱状图展示
   - **每月报告**（月末最后一天）
     - 本月会诊总数量
     - 各类型会诊数量统计
     - 各科室分布饼图
     - 成长总结文字

4. ✅ **数据导出模块**
   - Excel格式导出
   - 包含所有历史记录
   - 包含统计汇总数据
   - 文件命名格式：`会诊记录_YYYYMMDD.xlsx`

5. ✅ **本地存储**
   - iPhone本地存储
   - IndexedDB数据库结构化存储

### V2 及以后版本
- 数据可视化增强（趋势分析、热力图）
- 智能功能（要点模板、效率评分）
- 协作功能（邮件发送、团队对比）
- iOS原生优化（Siri、Widget）

---

## 关键业务逻辑

### 1. 记录创建逻辑
- **记录时机**：收到会诊通知或会诊进行中
- **必填项**：日期、科室、患者编号、年龄、会诊要点
- **可选项**：会诊类型（默认"普通会诊"）
- **日期限制**：不允许创建未来日期记录
- **编号格式**：支持数字和字母组合
- **操作流程**：表单填写 → 保存 → 返回列表

### 2. 记录修改逻辑
- **修改入口**：列表页点击记录进入编辑模式
- **数据填充**：编辑表单自动填充已有数据
- **保存机制**：修改后立即保存到本地存储
- **撤销机制**：不提供撤销功能，修改前需确认

### 3. 统计计算逻辑
- **周定义**：周一至周日
- **月定义**：自然月
- **统计周期**：实时计算（每次查看时）
- **统计口径**：按记录创建时间统计，非会诊实际时间
- **数据准确性**：删除记录后，统计数据实时更新

### 4. 导出逻辑
- Excel导出包含所有历史记录
- 默认按日期降序排列
- 统计数据自动计算并插入工作表
- 导出文件命名格式：`会诊记录_YYYYMMDD.xlsx`

---

## 数据契约

### 核心数据模型

#### 会诊记录 (ConsultationRecord)
```javascript
{
  id: "string",           // 唯一标识符（UUID）
  date: "Date",           // 会诊日期
  department: "string",   // 科室名称
  patientId: "string",    // 患者编号
  patientAge: "number",   // 患者年龄
  notes: "string",       // 会诊要点
  type: "enum",          // 会诊类型 ('normal' | 'multi' | 'mdt')
  createdAt: "Date",     // 创建时间
  updatedAt: "Date"      // 更新时间
}
```

#### 统计数据 (Statistics)
```javascript
{
  period: "enum",         // 'week' | 'month'
  periodStart: "Date",    // 统计周期开始
  periodEnd: "Date",      // 统计周期结束
  totalCount: "number",   // 总记录数
  typeStats: {
    normal: "number",     // 普通会诊数量
    multi: "number",      // 多学科会诊数量
    mdt: "number"        // MDT数量
  },
  departmentStats: [       // 科室分布
    {
      department: "string",
      count: "number"
    }
  ]
}
```

#### 科室配置 (Departments)
```javascript
const DEPARTMENTS = [
  '心内科', '呼吸科', '消化科', '神经内科',
  '肾内科', '内分泌科', '肿瘤科', '感染科',
  '普外科', '骨科', '神经外科', '心胸外科',
  '泌尿外科', '妇产科', '儿科', '急诊科',
  'ICU', '麻醉科', '影像科', '检验科'
];
```

---

## MVP 原型设计

### 设计理念：表单优先设计 (原型C)

#### 1. 新增记录页面
```
┌─────────────────────────────────────┐
│  ✏️ 新增会诊记录                    │
├─────────────────────────────────────┤
│                                     │
│  📅 日期: [2024-01-18    ]         │
│  🏥 科室: [心内科     ▼]           │
│  👤 患者编号: [123456]              │
│  👤 患者年龄: [65]岁               │
│                                     │
│  💬 会诊要点:                      │
│  ┌───────────────────────────────┐ │
│  │                               │ │
│  │  建议使用XX药物，避免...       │ │
│  │                               │ │
│  └───────────────────────────────┘ │
│                                     │
│  🔖 类型: ○普通  ○多学科  ○MDT    │
│                                     │
│      [取消]      [保存记录]         │
│                                     │
└─────────────────────────────────────┘
```

#### 2. 历史记录列表页
```
┌─────────────────────────────────────┐
│  📋 会诊记录          [+新增] [📊] │
├─────────────────────────────────────┤
│                                     │
│  ┌───────────────────────────────┐  │
│  │ 1月18日  周四  10:30         │  │
│  │ 心内科 | 普通会诊              │  │
│  │ 患者: 123456 (65岁)           │  │
│  │ 建议调整用药剂量...           │  │
│  │              [编辑] [删除]     │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ 1月17日  周三  14:20         │  │
│  │ 呼吸科 | MDT                  │  │
│  │ 患者: 234567 (72岁)           │  │
│  │ 多学科讨论治疗方案...         │  │
│  │              [编辑] [删除]     │  │
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
[底部导航] 记录  统计  导出  设置
```

#### 3. 统计报告页面
```
┌─────────────────────────────────────┐
│  📊 统计报告           [导出Excel]   │
├─────────────────────────────────────┤
│                                     │
│  📅 本周 (1月15-21)                 │
│                                     │
│  总计: 23次会诊                     │
│                                     │
│  类型分布:                           │
│  ████████████ 普通  15次            │
│  ████████     多学科  8次           │
│  ░░░░░░░░░░░░ MDT     0次           │
│                                     │
│  ┌───────────────────────────────┐  │
│  │     [柱状图显示]              │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│  📅 本月 (1月)                      │
│                                     │
│  总计: 87次会诊                     │
│                                     │
│  ┌───────────────────────────────┐  │
│  │     [饼图显示科室分布]         │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│  💡 成长总结:                       │
│  本月会诊量较上月增长15%，主要增长  │
│  在心内科和呼吸科。建议优化这两个  │
│  科室的工作流程。                   │
│                                     │
└─────────────────────────────────────┘
```

---

## 架构设计蓝图

### 技术架构概览

#### 技术选型
- **前端框架：** Vue 3 + Composition API (轻量级，50KB gzipped)
- **UI组件库：** Tailwind CSS (快速样式开发)
- **数据存储：** IndexedDB (本地结构化存储)
- **图表库：** Chart.js (简单易用，图表丰富)
- **Excel导出：** SheetJS (xlsx库)
- **PWA支持：** Service Worker + Web App Manifest
- **构建工具：** Vite (快速开发构建)

#### 项目结构
```
consultation-tracker/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── icons/
│
├── src/
│   ├── components/          # Vue组件
│   │   ├── RecordForm.vue
│   │   ├── RecordList.vue
│   │   ├── Statistics.vue
│   │   └── common/
│   │
│   ├── views/              # 页面视图
│   │   ├── HomeView.vue
│   │   ├── RecordView.vue
│   │   ├── StatisticsView.vue
│   │   └── SettingsView.vue
│   │
│   ├── stores/             # Pinia状态管理
│   │   └── records.ts
│   │
│   ├── services/           # 业务逻辑
│   │   ├── database.ts
│   │   ├── export.ts
│   │   └── statistics.ts
│   │
│   ├── utils/              # 工具函数
│   │   ├── date.ts
│   │   └── validation.ts
│   │
│   ├── assets/
│   └── main.ts
│
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

### 核心流程图

#### 1. 记录创建流程
```mermaid
sequenceDiagram
    participant U as User
    participant F as Form组件
    participant S as Store
    participant D as Database

    U->>F: 点击"新增记录"
    F->>F: 初始化空表单
    U->>F: 填写表单信息
    F->>F: 表单验证
    alt 验证失败
        F->>U: 显示错误信息
    else 验证成功
        F->>S: saveRecord(record)
        S->>D: insert(record)
        D-->>S: 成功
        S-->>F: 成功
        F->>F: 清空表单
        F->>U: 提示"保存成功"
    end
```

#### 2. 统计计算流程
```mermaid
sequenceDiagram
    participant U as User
    participant V as Statistics视图
    participant S as Statistics服务
    participant D as Database

    U->>V: 打开统计页面
    V->>S: calculateStats(startDate, endDate)
    S->>D: queryRecords(dateRange)
    D-->>S: 返回记录列表
    S->>S: 统计计算
    S->>S: 生成图表数据
    S-->>V: 返回统计数据
    V->>V: 渲染图表
    V->>U: 显示统计报告
```

#### 3. 数据导出流程
```mermaid
sequenceDiagram
    participant U as User
    participant E as Export服务
    participant D as Database
    participant F as FileSystem

    U->>E: 触发导出Excel
    E->>D: queryAllRecords()
    D-->>E: 返回所有记录
    E->>E: 生成Excel文件
    E->>E: 计算统计数据
    E->>F: 创建文件
    F-->>E: 文件下载链接
    E->>U: 触发下载
```

### 组件交互说明

#### 核心组件关系
```
App.vue
├── RecordForm.vue (新增/编辑记录)
├── RecordList.vue (记录列表)
├── Statistics.vue (统计图表)
├── ExportButton.vue (导出功能)
└── Navigation.vue (底部导航)
```

#### 组件交互数据流

##### 1. 新增记录交互
```mermaid
flowchart TD
    A[RecordForm] -->|保存| B[Pinia Store]
    B -->|更新| C[IndexedDB]
    C -->|触发| D[RecordList更新]
    B -->|触发| E[Statistics重新计算]
```

##### 2. 查看统计交互
```mermaid
flowchart TD
    A[Statistics视图] -->|查询| B[Statistics服务]
    B -->|读取| C[IndexedDB]
    C -->|返回| B[统计数据]
    B -->|渲染| D[Chart.js图表]
```

#### 状态管理 (Pinia Store)
```typescript
// stores/records.ts
export const useRecordStore = defineStore('records', () => {
  const records = ref<ConsultationRecord[]>([])
  const isLoading = ref(false)

  // 创建记录
  const addRecord = async (record: ConsultationRecord) => {
    // 1. 保存到IndexedDB
    // 2. 更新本地状态
    // 3. 触发统计更新
  }

  // 更新记录
  const updateRecord = async (id: string, updates: Partial<ConsultationRecord>) => {
    // 1. 更新IndexedDB
    // 2. 更新本地状态
  }

  // 删除记录
  const deleteRecord = async (id: string) => {
    // 1. 从IndexedDB删除
    // 2. 从本地状态移除
  }

  // 获取记录
  const getRecords = (startDate?: Date, endDate?: Date) => {
    // 根据日期范围过滤
  }

  return {
    records,
    isLoading,
    addRecord,
    updateRecord,
    deleteRecord,
    getRecords
  }
})
```

### 数据存储设计

#### IndexedDB Schema
```typescript
// 数据库名称：consultation-tracker
// 版本：1

const dbName = 'consultation-tracker'
const dbVersion = 1

// 对象存储：records
{
  keyPath: 'id',        // 主键
  autoIncrement: false  // 使用UUID
}

// 索引
- index: 'date'         // 按日期查询
- index: 'department'   // 按科室查询
- index: 'type'         // 按类型查询
}
```

#### 数据操作API
```typescript
// services/database.ts
class DatabaseService {
  async addRecord(record: ConsultationRecord): Promise<void>
  async updateRecord(id: string, updates: Partial<ConsultationRecord>): Promise<void>
  async deleteRecord(id: string): Promise<void>
  async getRecord(id: string): Promise<ConsultationRecord | null>
  async getAllRecords(): Promise<ConsultationRecord[]>
  async getRecordsByDateRange(start: Date, end: Date): Promise<ConsultationRecord[]>
  async getRecordsByDepartment(department: string): Promise<ConsultationRecord[]>
  async getStatistics(period: 'week' | 'month'): Promise<Statistics>
}
```

### 技术选型与风险评估

#### 关键技术选型

##### 1. 前端框架：Vue 3
**选择理由：**
- 轻量级：核心库仅50KB gzipped
- 学习曲线平缓：相比React更易上手
- 组合式API：代码复用性高
- 响应式系统：数据变化自动更新UI

**替代方案：**
- React：生态更丰富，但学习成本高
- 原生JavaScript：轻量但代码复杂度高

##### 2. 数据存储：IndexedDB
**选择理由：**
- 原生支持：无需额外库
- 容量大：理论上无限制（实际受浏览器限制）
- 结构化存储：支持复杂对象
- 异步API：不影响UI渲染

**风险：**
- **风险1**：Safari浏览器IndexedDB支持问题
  - **解决方案**：检测浏览器，不支持时降级到LocalStorage
- **风险2**：数据迁移困难
  - **解决方案**：设计版本号机制，支持数据库升级

##### 3. 图表库：Chart.js
**选择理由：**
- 轻量：仅200KB
- 易用：API简单，文档完善
- 功能完整：支持柱状图、饼图、折线图
- 响应式：自动适配移动端

**风险：**
- **风险1**：图表定制化受限
  - **解决方案**：基本图表需求足够，复杂需求可在V2使用D3.js

##### 4. Excel导出：SheetJS
**选择理由：**
- 功能完整：支持复杂Excel格式
- 兼容性好：支持多种Excel版本
- 性能优：导出速度快

**风险：**
- **风险1**：库体积大（500KB）
  - **解决方案**：仅在导出页面懒加载

##### 5. PWA支持
**选择理由：**
- 原生体验：可添加到桌面，像APP一样使用
- 离线功能：Service Worker缓存关键资源
- 跨平台：同时支持iOS和Android
- 无需应用商店：直接访问URL即可安装

**风险：**
- **风险1**：iOS PWA功能限制
  - **解决方案**：降级为响应式网页版

#### 技术栈总结
```yaml
前端框架: Vue 3 + Vite
UI框架: Tailwind CSS
状态管理: Pinia
数据存储: IndexedDB
图表库: Chart.js
Excel导出: SheetJS
PWA: Service Worker + Web App Manifest
构建工具: Vite
包管理: npm
```

#### 开发风险评估

| 风险项 | 风险级别 | 影响 | 缓解措施 |
|--------|----------|------|----------|
| Safari IndexedDB兼容 | 中 | 部分用户数据无法保存 | 检测降级到LocalStorage |
| PWA iOS限制 | 中 | 部分PWA功能不可用 | 提供响应式网页版作为备选 |
| 数据丢失 | 高 | 用户数据永久丢失 | 引导用户定期导出Excel备份 |
| 性能问题 | 低 | 大量记录时加载慢 | 分页加载 + 虚拟滚动 |
| 浏览器兼容 | 低 | 部分功能异常 | 最低支持iOS 13+ |

---

## 开发里程碑

### Phase 1: 基础框架搭建 (Week 1-2)
- [ ] 初始化Vue 3 + Vite项目
- [ ] 配置Tailwind CSS
- [ ] 配置PWA (Service Worker + Manifest)
- [ ] 搭建基础路由和导航
- [ ] 集成IndexedDB存储层

### Phase 2: 核心功能开发 (Week 3-5)
- [ ] 开发RecordForm组件（新增/编辑）
- [ ] 开发RecordList组件（列表展示）
- [ ] 实现CRUD操作
- [ ] 开发科室选择下拉组件
- [ ] 实现表单验证

### Phase 3: 统计功能开发 (Week 6-7)
- [ ] 开发Statistics服务
- [ ] 集成Chart.js
- [ ] 开发统计报告页面
- [ ] 实现柱状图和饼图

### Phase 4: 导出功能开发 (Week 8)
- [ ] 集成SheetJS
- [ ] 开发Excel导出功能
- [ ] 实现文件下载

### Phase 5: 测试与优化 (Week 9-10)
- [ ] 功能测试
- [ ] 性能优化
- [ ] iPhone适配测试
- [ ] PWA安装测试
- [ ] 数据备份测试

### Phase 6: 发布上线 (Week 11-12)
- [ ] 部署到生产环境
- [ ] 配置域名
- [ ] 生成二维码
- [ ] 用户测试反馈收集

---

## 成功指标

### 量化指标
- **功能完成度：** 100%完成MVP功能列表
- **性能指标：** 页面加载时间 < 2秒
- **兼容性：** 支持iOS 13+ Safari
- **可用性：** 单次记录操作 < 30秒

### 用户体验指标
- **易用性：** 新用户5分钟内完成首次记录
- **稳定性：** 崩溃率 < 0.1%
- **留存率：** 周留存率 > 80%

---

## 后续迭代规划

### V1.1 (1个月后)
- 数据备份提醒功能
- 记录搜索功能
- 深色模式支持

### V1.2 (2个月后)
- 语音输入支持
- 快捷操作按钮
- 批量导出功能

### V2.0 (3个月后)
- 数据可视化增强（趋势分析）
- 智能推荐（常见建议模板）
- 年度报告生成

---

## 结语

这款产品将极大提升临床药师的工作效率，通过极简的操作流程和专业的统计报告，帮助药师更好地管理工作量和优化工作流程。

**MVP的核心价值在于：**
1. **简单**：3步完成记录，操作直观
2. **专业**：针对药师工作场景定制
3. **实用**：自动生成工作总结
4. **可靠**：本地存储，数据安全

期待这款产品能够帮助您提升工作效率！🚀
