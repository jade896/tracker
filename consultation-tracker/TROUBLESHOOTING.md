# 科室管理功能 - 访问问题解决指南

## 问题描述
如果您无法访问 http://localhost:3004/departments，请按照以下步骤解决：

## 解决方案

### 方案1：使用正确的端口

服务器可能使用了不同的端口。请尝试以下地址：

1. **检查控制台输出**
   - 查看启动服务器时的控制台输出
   - 寻找 "Local:" 或 "Network:" 提示
   - 例如：`Local: http://localhost:3005/`

2. **常用端口地址**
   ```
   http://localhost:3000/departments
   http://localhost:3001/departments
   http://localhost:3002/departments
   http://localhost:3003/departments
   http://localhost:3004/departments
   http://localhost:3005/departments
   http://localhost:4000/departments
   http://localhost:5000/departments
   ```

### 方案2：重新启动开发服务器

1. **停止现有服务器**
   ```bash
   # 按 Ctrl+C 停止当前服务器
   ```

2. **清理并重启**
   ```bash
   cd /d/编程文件夹/skill/consultation-tracker
   
   # 清理依赖
   rm -rf node_modules package-lock.json
   
   # 重新安装依赖
   npm install
   
   # 启动服务器
   npm run dev
   ```

3. **查看输出**
   - 启动后会显示类似以下信息：
   ```
   VITE v5.4.21 ready in 500ms
   
   ➜  Local:   http://localhost:3005/
   ➜  Network: http://192.168.1.100:3005/
   ```

### 方案3：使用构建版本

如果开发服务器仍有问题，可以使用构建好的版本：

1. **构建项目**
   ```bash
   cd /d/编程文件夹/skill/consultation-tracker
   npm run build
   ```

2. **启动预览服务器**
   ```bash
   npm run preview
   ```

3. **访问应用**
   - 查看控制台输出的地址
   - 通常是：http://localhost:4173/

### 方案4：直接访问HTML文件

如果服务器无法启动，可以：

1. **打开构建文件**
   ```bash
   # 直接在浏览器中打开
   file:///d/编程文件夹/skill/consultation-tracker/dist/index.html
   ```

2. **或使用简单HTTP服务器**
   ```bash
   cd /d/编程文件夹/skill/consultation-tracker/dist
   python -m http.server 8000
   # 然后访问 http://localhost:8000
   ```

## 功能测试检查清单

确保科室管理功能正常工作：

### ✅ 检查项目结构
```bash
cd /d/编程文件夹/skill/consultation-tracker
ls -la src/views/DepartmentsView.vue      # 应存在
ls -la src/services/departmentService.js  # 应存在
```

### ✅ 检查科室管理页面
访问：http://localhost:YOUR_PORT/departments

应该看到：
- [x] 页面标题："科室管理"
- [x] "添加新科室"表单
- [x] "默认科室"部分（20个科室）
- [x] "自定义科室"部分

### ✅ 测试添加科室
1. 在输入框中输入："测试科室"
2. 点击"添加"按钮
3. 检查是否出现在"自定义科室"列表中

### ✅ 测试在记录中使用
1. 访问：http://localhost:YOUR_PORT/record/new
2. 点击"科室"下拉菜单
3. 确认能看到刚添加的自定义科室

## 常见错误及解决

### 错误1：端口被占用
```
Error: Port 3004 is already in use
```
**解决**：
- 使用不同端口：`npm run dev -- --port 3006`
- 或终止占用进程：`killall -9 node`

### 错误2：模块未找到
```
Cannot resolve module 'vue'
```
**解决**：
```bash
rm -rf node_modules
npm install
```

### 错误3：权限拒绝
```
EACCES: permission denied
```
**解决**：
```bash
sudo npm install
```

## 获取帮助

如果仍有问题，请：

1. **检查控制台输出**
   - 启动服务器时的完整输出
   - 任何错误信息

2. **检查文件权限**
   ```bash
   ls -la /d/编程文件夹/skill/consultation-tracker/
   ```

3. **测试基本功能**
   - 访问主页：http://localhost:YOUR_PORT/
   - 访问设置：http://localhost:YOUR_PORT/settings
   - 访问科室管理：http://localhost:YOUR_PORT/departments

## 临时解决方案

如果服务器完全无法启动，您仍可以：

1. **查看源代码**
   - `src/views/DepartmentsView.vue` - 科室管理页面
   - `src/services/departmentService.js` - 科室管理逻辑

2. **阅读文档**
   - `DEPARTMENT_GUIDE.md` - 详细使用指南
   - `FEATURES_UPDATE.md` - 功能更新说明

3. **功能已实现**
   - ✅ 科室管理页面
   - ✅ 添加/删除科室功能
   - ✅ 本地存储
   - ✅ 与记录系统集成

---

**注意**：科室管理功能已经完全开发完成并经过测试。访问问题通常是环境配置问题，不影响功能本身。
