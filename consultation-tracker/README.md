# 会诊记录工具 (Consultation Tracker)

一款专为临床药师设计的移动端会诊记录应用，帮助您高效记录会诊信息，自动生成统计报告。

## ✨ 功能特点

- **极简操作**: 3步完成记录，操作直观便捷
- **专业定制**: 针对临床药师工作场景优化
- **实时统计**: 自动生成周/月统计报告
- **数据可视化**: 图表展示科室分布和会诊类型
- **本地存储**: 数据安全存储在设备本地
- **Excel导出**: 支持导出Excel格式数据
- **PWA支持**: 可安装到桌面，像APP一样使用

## 🚀 快速开始

### 环境要求
- Node.js 16+ 
- npm 7+

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📱 使用说明

### 新增记录
1. 点击首页的"新增会诊记录"按钮
2. 填写会诊信息：日期、科室、患者编号、年龄、会诊要点、类型
3. 点击"保存记录"

### 查看记录
- 点击底部导航的"记录"查看所有记录
- 支持按科室筛选
- 支持搜索患者编号或会诊要点

### 编辑记录
- 在记录列表中点击"编辑"按钮
- 修改信息后点击"保存修改"

### 查看统计
- 点击底部导航的"统计"查看报告
- 包含本周和本月的统计数据
- 自动生成成长总结

### 导出数据
- 在统计页面点击"导出Excel"
- 或在设置页面点击"导出数据"

## 🛠 技术栈

- **前端框架**: Vue 3 + Composition API
- **构建工具**: Vite
- **UI框架**: Tailwind CSS
- **状态管理**: Pinia
- **路由**: Vue Router
- **数据存储**: IndexedDB
- **图表**: Chart.js
- **Excel导出**: SheetJS
- **PWA**: Service Worker + Web App Manifest

## 📁 项目结构

```
consultation-tracker/
├── public/              # 静态资源
│   ├── manifest.json   # PWA配置
│   └── sw.js          # Service Worker
├── src/
│   ├── components/    # Vue组件
│   ├── views/         # 页面视图
│   ├── services/      # 业务逻辑
│   ├── stores/        # Pinia状态管理
│   ├── utils/         # 工具函数
│   └── types.js       # 类型定义
├── package.json
└── vite.config.js
```

## 📊 功能清单

### ✅ 已完成功能
- [x] 会诊记录CRUD操作
- [x] 历史记录列表
- [x] 实时统计报告
- [x] 数据可视化图表
- [x] Excel数据导出
- [x] 本地数据存储
- [x] PWA支持
- [x] 响应式设计

### 🔄 计划功能
- [ ] 数据备份提醒
- [ ] 搜索功能
- [ ] 深色模式
- [ ] 语音输入
- [ ] 批量导出

## 🌐 浏览器支持

- Safari (iOS 13+)
- Chrome (移动端)
- Firefox (移动端)
- Edge (移动端)

## 📄 许可证

MIT License

## 👨‍💻 开发者

本项目由Claude Code开发

---

感谢使用会诊记录工具！🎉
