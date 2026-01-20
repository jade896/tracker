/**
 * @typedef {Object} ConsultationRecord
 * @property {string} id - 唯一标识符
 * @property {Date} date - 会诊日期
 * @property {string} department - 科室名称
 * @property {string} patientId - 患者编号
 * @property {number} patientAge - 患者年龄
 * @property {string} notes - 会诊要点
 * @property {'normal' | 'multi' | 'mdt'} type - 会诊类型
 * @property {Date} createdAt - 创建时间
 * @property {Date} updatedAt - 更新时间
 */

/**
 * @typedef {Object} Statistics
 * @property {'week' | 'month'} period - 统计周期
 * @property {Date} periodStart - 统计周期开始
 * @property {Date} periodEnd - 统计周期结束
 * @property {number} totalCount - 总记录数
 * @property {Object} typeStats - 类型统计
 * @property {number} typeStats.normal - 普通会诊数量
 * @property {number} typeStats.multi - 多学科会诊数量
 * @property {number} typeStats.mdt - MDT数量
 * @property {Array<{department: string, count: number}>} departmentStats - 科室分布
 */
