/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 获取今天的日期字符串
 */
function getToday() {
  return formatDate(new Date());
}

/**
 * 解析日期字符串为Date对象
 */
function parseDate(dateString) {
  return new Date(dateString);
}

/**
 * 获取星期几的中文名称
 */
function getWeekday(date) {
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const d = new Date(date);
  return weekdays[d.getDay()];
}

export {
  formatDate,
  getToday,
  parseDate,
  getWeekday
};
