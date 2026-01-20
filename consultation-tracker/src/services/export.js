import * as XLSX from 'xlsx';

/**
 * 导出Excel文件
 * @param {Array} records - 记录数组
 */
function exportToExcel(records) {
  // 准备记录数据
  const recordData = records.map(record => ({
    '会诊日期': formatDate(record.date),
    '科室': record.department,
    '患者编号': record.patientId,
    '患者年龄': record.patientAge,
    '会诊类型': getTypeLabel(record.type),
    '会诊要点': record.notes,
    '创建时间': formatDateTime(record.createdAt)
  }));

  // 准备统计数据
  const statsData = [];
  statsData.push(['统计项目', '数值']);
  statsData.push(['记录总数', records.length]);

  // 按类型统计
  const typeStats = {
    normal: records.filter(r => r.type === 'normal').length,
    multi: records.filter(r => r.type === 'multi').length,
    mdt: records.filter(r => r.type === 'mdt').length
  };

  statsData.push([]);
  statsData.push(['类型统计', '']);
  statsData.push(['普通会诊', typeStats.normal]);
  statsData.push(['多学科会诊', typeStats.multi]);
  statsData.push(['MDT', typeStats.mdt]);

  // 按科室统计
  const deptMap = new Map();
  records.forEach(record => {
    const dept = record.department;
    deptMap.set(dept, (deptMap.get(dept) || 0) + 1);
  });

  statsData.push([]);
  statsData.push(['科室分布', '']);
  Array.from(deptMap.entries())
    .sort((a, b) => b[1] - a[1])
    .forEach(([dept, count]) => {
      statsData.push([dept, count]);
    });

  // 创建工作簿
  const wb = XLSX.utils.book_new();

  // 创建记录工作表
  const recordWs = XLSX.utils.json_to_sheet(recordData);
  XLSX.utils.book_append_sheet(wb, recordWs, '会诊记录');

  // 创建统计工作表
  const statsWs = XLSX.utils.aoa_to_sheet(statsData);
  XLSX.utils.book_append_sheet(wb, statsWs, '统计数据');

  // 生成文件名
  const now = new Date();
  const fileName = `会诊记录_${formatDateForFileName(now)}.xlsx`;

  // 导出文件
  XLSX.writeFile(wb, fileName);
}

/**
 * 格式化日期
 */
function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const weekday = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];

  return `${year}-${month}-${day} (周${weekday})`;
}

/**
 * 格式化日期时间
 */
function formatDateTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * 格式化文件名日期
 */
function formatDateForFileName(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${year}${month}${day}`;
}

/**
 * 获取类型标签
 */
function getTypeLabel(type) {
  const labels = {
    normal: '普通会诊',
    multi: '多学科会诊',
    mdt: 'MDT'
  };
  return labels[type] || type;
}

export { exportToExcel };
