import { DEPARTMENTS as DEFAULT_DEPARTMENTS } from '../utils/departments';

const STORAGE_KEY = 'custom_departments';

/**
 * 获取所有科室（默认 + 自定义）
 */
function getAllDepartments() {
  const customDepartments = getCustomDepartments();
  return [...DEFAULT_DEPARTMENTS, ...customDepartments];
}

/**
 * 获取自定义科室
 */
function getCustomDepartments() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading custom departments:', error);
    return [];
  }
}

/**
 * 保存自定义科室
 */
function saveCustomDepartments(departments) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(departments));
    return true;
  } catch (error) {
    console.error('Error saving custom departments:', error);
    return false;
  }
}

/**
 * 添加新科室
 */
function addDepartment(name) {
  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new Error('科室名称不能为空');
  }

  // 检查是否已存在
  if (isDepartmentExists(trimmedName)) {
    throw new Error('科室名称已存在');
  }

  const customDepartments = getCustomDepartments();
  customDepartments.push(trimmedName);

  if (saveCustomDepartments(customDepartments)) {
    return trimmedName;
  } else {
    throw new Error('保存失败');
  }
}

/**
 * 删除科室
 */
function deleteDepartment(name) {
  // 检查是否是默认科室（默认科室不能删除）
  if (DEFAULT_DEPARTMENTS.includes(name)) {
    throw new Error('默认科室不能删除');
  }

  const customDepartments = getCustomDepartments();
  const index = customDepartments.indexOf(name);

  if (index === -1) {
    throw new Error('科室不存在');
  }

  customDepartments.splice(index, 1);

  if (saveCustomDepartments(customDepartments)) {
    return true;
  } else {
    throw new Error('删除失败');
  }
}

/**
 * 检查科室是否已存在
 */
function isDepartmentExists(name) {
  const allDepartments = getAllDepartments();
  return allDepartments.includes(name);
}

/**
 * 获取科室列表（用于下拉选择）
 */
function getDepartmentOptions() {
  const allDepartments = getAllDepartments();
  return allDepartments.map(dept => ({
    value: dept,
    label: dept,
    isDefault: DEFAULT_DEPARTMENTS.includes(dept)
  }));
}

export {
  getAllDepartments,
  getCustomDepartments,
  saveCustomDepartments,
  addDepartment,
  deleteDepartment,
  isDepartmentExists,
  getDepartmentOptions
};
