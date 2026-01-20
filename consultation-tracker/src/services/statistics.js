/**
 * 获取本周的开始和结束日期
 */
function getWeekRange(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // 调整为周一开始
  const start = new Date(d.setDate(diff));
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

/**
 * 获取本月的开始和结束日期
 */
function getMonthRange(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

/**
 * 计算统计数据
 * @param {Array} records - 记录数组
 * @param {'week' | 'month'} period - 统计周期
 */
function calculateStatistics(records, period = 'week') {
  const range = period === 'week' ? getWeekRange() : getMonthRange();

  // 过滤记录
  const filteredRecords = records.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate >= range.start && recordDate <= range.end;
  });

  // 计算总数
  const totalCount = filteredRecords.length;

  // 计算类型统计
  const typeStats = {
    normal: filteredRecords.filter(r => r.type === 'normal').length,
    multi: filteredRecords.filter(r => r.type === 'multi').length,
    mdt: filteredRecords.filter(r => r.type === 'mdt').length
  };

  // 计算科室分布
  const departmentMap = new Map();
  filteredRecords.forEach(record => {
    const dept = record.department;
    departmentMap.set(dept, (departmentMap.get(dept) || 0) + 1);
  });

  const departmentStats = Array.from(departmentMap.entries())
    .map(([department, count]) => ({ department, count }))
    .sort((a, b) => b.count - a.count);

  // 生成成长总结
  const growthSummary = generateGrowthSummary(records, filteredRecords, period);

  return {
    period,
    periodStart: range.start,
    periodEnd: range.end,
    totalCount,
    typeStats,
    departmentStats,
    growthSummary
  };
}

/**
 * 生成成长总结
 * @param {Array} allRecords - 所有记录
 * @param {Array} currentRecords - 当前周期记录
 * @param {'week' | 'month'} period - 统计周期
 */
function generateGrowthSummary(allRecords, currentRecords, period) {
  const currentCount = currentRecords.length;

  let previousCount = 0;
  let growthText = '';

  if (period === 'week') {
    // 计算上一周
    const currentDate = new Date();
    const lastWeekDate = new Date(currentDate);
    lastWeekDate.setDate(currentDate.getDate() - 7);
    const { start: lastWeekStart, end: lastWeekEnd } = getWeekRange(lastWeekDate);

    previousCount = allRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= lastWeekStart && recordDate <= lastWeekEnd;
    }).length;

    if (currentCount > previousCount) {
      const growth = ((currentCount - previousCount) / previousCount * 100).toFixed(0);
      growthText = `本周会诊量较上周增长${growth}%，继续保持良好的工作节奏。`;
    } else if (currentCount < previousCount) {
      const decline = ((previousCount - currentCount) / previousCount * 100).toFixed(0);
      growthText = `本周会诊量较上周下降${decline}%，可关注工作量变化原因。`;
    } else {
      growthText = `本周会诊量与上周持平，工作节奏稳定。`;
    }
  } else {
    // 计算上一月
    const currentDate = new Date();
    const lastMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, currentDate.getDate());
    const { start: lastMonthStart, end: lastMonthEnd } = getMonthRange(lastMonthDate);

    previousCount = allRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= lastMonthStart && recordDate <= lastMonthEnd;
    }).length;

    if (currentCount > previousCount) {
      const growth = ((currentCount - previousCount) / previousCount * 100).toFixed(0);
      growthText = `本月会诊量较上月增长${growth}%，专业服务能力持续提升。`;
    } else if (currentCount < previousCount) {
      const decline = ((previousCount - currentCount) / previousCount * 100).toFixed(0);
      growthText = `本月会诊量较上月下降${decline}%，建议分析变化原因，优化工作流程。`;
    } else {
      growthText = `本月会诊量与上月持平，工作量保持稳定。`;
    }
  }

  // 添加科室信息
  const departmentMap = new Map();
  currentRecords.forEach(record => {
    const dept = record.department;
    departmentMap.set(dept, (departmentMap.get(dept) || 0) + 1);
  });

  const sortedDepts = Array.from(departmentMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  if (sortedDepts.length > 0) {
    const topDepts = sortedDepts.map(([dept, count]) => `${dept}(${count}次)`).join('、');
    growthText += ` 本${period === 'week' ? '周' : '月'}主要服务科室：${topDepts}。`;
  }

  return growthText;
}

/**
 * 准备图表数据
 * @param {Object} stats - 统计数据
 */
function prepareChartData(stats) {
  // 类型分布柱状图数据
  const typeChartData = {
    labels: ['普通会诊', '多学科会诊', 'MDT'],
    datasets: [{
      label: '会诊数量',
      data: [stats.typeStats.normal, stats.typeStats.multi, stats.typeStats.mdt],
      backgroundColor: [
        'rgba(14, 165, 233, 0.8)',
        'rgba(99, 102, 241, 0.8)',
        'rgba(168, 85, 247, 0.8)'
      ],
      borderColor: [
        'rgb(14, 165, 233)',
        'rgb(99, 102, 241)',
        'rgb(168, 85, 247)'
      ],
      borderWidth: 1
    }]
  };

  // 科室分布饼图数据
  const departmentChartData = {
    labels: stats.departmentStats.map(d => d.department),
    datasets: [{
      data: stats.departmentStats.map(d => d.count),
      backgroundColor: [
        'rgba(14, 165, 233, 0.8)',
        'rgba(99, 102, 241, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(251, 146, 60, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(168, 85, 247, 0.8)',
      ]
    }]
  };

  return {
    typeChartData,
    departmentChartData
  };
}

export {
  getWeekRange,
  getMonthRange,
  calculateStatistics,
  prepareChartData
};
