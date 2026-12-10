import type {
  DailySchedulePlan,
  MainTask,
  NotebookData,
  RoutineItem,
  ScheduledBlock,
} from './types.ts';
import { parseTimeToMinutes, validateNotebookData } from './schema.ts';

export const DECEMBER_PLAN_START = '2026-12-10';
export const DECEMBER_PLAN_END = '2026-12-27';

interface BlockSeed {
  sourceType: ScheduledBlock['sourceType'];
  sourceId: string;
  title: string;
  start: string;
  end: string;
  reason: string;
  locked?: boolean;
}

function buildDailyPlan(
  date: string,
  generatedAt: string,
  seeds: BlockSeed[],
  warnings: string[] = [],
): DailySchedulePlan {
  const blocks: ScheduledBlock[] = seeds.map((seed, index) => ({
    id: `nb-blk-${date}-${String(index + 1).padStart(2, '0')}`,
    date,
    sourceType: seed.sourceType,
    sourceIds: [seed.sourceId],
    title: seed.title,
    startMinute: parseTimeToMinutes(seed.start),
    endMinute: parseTimeToMinutes(seed.end),
    locked: seed.locked ?? seed.sourceType === 'routine',
    completed: false,
    creditedMinutes: 0,
    reason: seed.reason,
  }));

  return {
    date,
    generatedAt,
    mode: 'full_day',
    blocks,
    unscheduledTasks: [],
    warnings,
  };
}

export function createDecemberExamPlan(nowIso = new Date().toISOString()): NotebookData {
  const routines: RoutineItem[] = [
    {
      id: 'nb-routine-dec-thu-eng',
      title: '周四早英语课（10:00 回宿舍，11:00 开始学习）',
      category: 'study',
      startTime: '08:00',
      endTime: '11:00',
      dayPattern: 'custom',
      customDays: [4],
      enabled: true,
      notes: '第 16 周结束后彻底无课；周三、周五早上无课',
      updatedAt: nowIso,
    },
    {
      id: 'nb-routine-dec-lunch',
      title: '午饭与午休',
      category: 'meal',
      startTime: '11:30',
      endTime: '13:30',
      dayPattern: 'everyday',
      enabled: true,
      updatedAt: nowIso,
    },
    {
      id: 'nb-routine-dec-dinner',
      title: '晚饭与休息放松',
      category: 'meal',
      startTime: '17:30',
      endTime: '18:45',
      dayPattern: 'everyday',
      enabled: true,
      updatedAt: nowIso,
    },
  ];

  const mainTasks: MainTask[] = [
    {
      id: 'nb-main-dec-cet6',
      title: '六级备考（CET-6）',
      description: '考前每天 3h（2h 整段 + 1h 灵活），12.12 下午考试收官',
      priority: 'P0',
      totalEstimatedMinutes: 480,
      completedMinutes: 0,
      dailyQuotaMinutes: 180,
      minSessionMinutes: 120,
      preferredPeriod: 'morning',
      deadline: '2026-12-12',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-csp',
      title: 'CCF CSP 认证备考',
      description: '考前每天 3h（2h 整段 + 1h 灵活），12.13 下午考试收官',
      priority: 'P0',
      totalEstimatedMinutes: 720,
      completedMinutes: 0,
      dailyQuotaMinutes: 180,
      minSessionMinutes: 120,
      preferredPeriod: 'afternoon',
      deadline: '2026-12-13',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-qt',
      title: 'Qt 课程答辩准备',
      description: '12.14 早上答辩前累计安排 8.5–9.5h（架构梳理、PPT、演示彩排与问答）',
      priority: 'P0',
      totalEstimatedMinutes: 510,
      completedMinutes: 0,
      dailyQuotaMinutes: 150,
      minSessionMinutes: 90,
      preferredPeriod: 'evening',
      deadline: '2026-12-14',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-coa',
      title: '计算机组成原理复习',
      description: '12.14 前每天 1–1.5h 保持，12.15–12.20 每天 5h 冲刺，12.21 考试',
      priority: 'P0',
      totalEstimatedMinutes: 2160,
      completedMinutes: 0,
      dailyQuotaMinutes: 300,
      minSessionMinutes: 60,
      preferredPeriod: 'morning',
      deadline: '2026-12-21',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-physics',
      title: '大学物理复习',
      description: '12.14 预热 1.5h，12.15–12.20 每天 3h，12.21 考完计组后每天 5h 冲刺',
      priority: 'P0',
      totalEstimatedMinutes: 3150,
      completedMinutes: 0,
      dailyQuotaMinutes: 300,
      minSessionMinutes: 90,
      preferredPeriod: 'morning',
      deadline: '2026-12-27',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-english',
      title: '英语期末备考（1h 分段）',
      description: '12.21 考完计组后启动，每天 2h，严格按 1h 为周期分段',
      priority: 'P1',
      totalEstimatedMinutes: 780,
      completedMinutes: 0,
      dailyQuotaMinutes: 120,
      minSessionMinutes: 60,
      preferredPeriod: 'afternoon',
      deadline: '2026-12-27',
      status: 'active',
      updatedAt: nowIso,
    },
    {
      id: 'nb-main-dec-acm',
      title: 'ACM 整段训练（两天一次）',
      description: '12.21 考完计组后启动，每次 2h 整段，排在 12.21 / 12.23 / 12.25 / 12.27',
      priority: 'P1',
      totalEstimatedMinutes: 480,
      completedMinutes: 0,
      dailyQuotaMinutes: 120,
      minSessionMinutes: 120,
      preferredPeriod: 'evening',
      deadline: '2026-12-27',
      status: 'active',
      updatedAt: nowIso,
    },
  ];

  const schedulesByDate: Record<string, DailySchedulePlan> = {};

  // 12.10 (周四)：早英语课 10:00 回宿舍 11:00 开学
  schedulesByDate['2026-12-10'] = buildDailyPlan('2026-12-10', nowIso, [
    { sourceType: 'routine', sourceId: 'nb-routine-dec-thu-eng', title: '英语课 + 10:00 回宿舍休整', start: '08:00', end: '11:00', reason: '周四早上英语课，10:00 回宿舍，11:00 开始学习' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-cet6', title: '六级（1h 灵活段）：翻译短语与作文框架', start: '11:00', end: '12:00', reason: '六级每日 3h 中的 1h 灵活段' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休', start: '12:00', end: '13:30', reason: '午间休整，保障下午两个 2h 整段专注' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-cet6', title: '六级（2h 整段）：限时整套听力 + 阅读实战', start: '13:30', end: '15:30', reason: '六级每日必备 2h 整段训练' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（2h 整段）：历年真题 T1–T3 限时编码', start: '15:45', end: '17:45', reason: 'CSP 每日必备 2h 整段刷题' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息放松', start: '17:45', end: '18:45', reason: '晚间用餐与切换状态' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（1h 灵活段）：错题复盘与 STL 模板整理', start: '18:45', end: '19:45', reason: 'CSP 每日 3h 中的 1h 灵活段' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-qt', title: 'Qt 答辩准备（1.5h）：梳理项目架构与核心代码', start: '20:00', end: '21:30', reason: 'Qt 答辩总 8–10h 第 1 次推进（累计 1.5h）' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组日常保持（1h）：按章回顾概念与作业题', start: '21:45', end: '22:45', reason: '12.14 前每日 1–1.5h 计组保持' },
  ]);

  // 12.11 (周五)：早上无课
  schedulesByDate['2026-12-11'] = buildDailyPlan('2026-12-11', nowIso, [
    { sourceType: 'main_task', sourceId: 'nb-main-dec-cet6', title: '六级（2h 整段）：考前全真限时模考', start: '08:30', end: '10:30', reason: '周五早上无课，上午黄金时段完成六级 2h 整段模考' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-cet6', title: '六级（1h 灵活段）：模考订正 + 作文/翻译高频模板', start: '10:45', end: '11:45', reason: '六级每日 3h 收尾' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休', start: '11:45', end: '13:30', reason: '午间休整' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（2h 整段）：限时模拟 T1–T3 实战', start: '13:30', end: '15:30', reason: 'CSP 每日必备 2h 整段训练' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（1h 灵活段）：调试复盘与边界技巧总结', start: '15:45', end: '16:45', reason: 'CSP 每日 3h 收尾' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组日常保持（1.5h）：核心章节与典型计算题', start: '17:00', end: '18:30', reason: '12.14 前每日 1–1.5h 计组保持' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息放松', start: '18:30', end: '19:30', reason: '晚间用餐休息' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-qt', title: 'Qt 答辩准备（2.5h）：完善 PPT、演示用例与排查 Bug', start: '19:30', end: '22:00', reason: 'Qt 答辩推进（累计 4.0h）' },
  ]);

  // 12.12 (周六)：下午考六级
  schedulesByDate['2026-12-12'] = buildDailyPlan('2026-12-12', nowIso, [
    { sourceType: 'main_task', sourceId: 'nb-main-dec-cet6', title: '六级（2h 整段）：考前保温（听力磨耳 + 作文/翻译速览）', start: '08:30', end: '10:30', reason: '考前最后 2h 整段保温' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（1h 灵活段）：轻度复习模板与输入输出规范', start: '10:45', end: '11:45', reason: '考六级前不刷新难题，完成 CSP 1h 灵活段' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休 + 带齐证件赴考', start: '11:45', end: '14:00', reason: '检查准考证、身份证、耳机与电池' },
    { sourceType: 'routine', sourceId: 'nb-exam-cet6', title: '【考试】大学英语六级（CET-6）', start: '14:00', end: '17:45', reason: '周六下午六级正式考试，考完即收官', locked: true },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 放松切换状态', start: '17:45', end: '18:45', reason: '考完六级适当放松，切换至 CSP 模式' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（2h 整段）：考前最后限时模拟（稳 T1–T2 抢 T3）', start: '18:45', end: '20:45', reason: 'CSP 每日必备 2h 整段训练' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组日常保持（1h）：轻度推进复习', start: '21:00', end: '22:00', reason: '保持每日计组手感' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-qt', title: 'Qt 答辩准备（1.5h）：核对演示脚本与核心代码说明', start: '22:00', end: '23:30', reason: 'Qt 答辩推进（累计 5.5h，精力足可弹性多补 0.5h）' },
  ]);

  // 12.13 (周日)：下午考 CSP
  schedulesByDate['2026-12-13'] = buildDailyPlan('2026-12-13', nowIso, [
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（2h 整段）：核心模板默写 + 中档模拟题热身', start: '08:30', end: '10:30', reason: '考前最后 2h 整段热身' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-csp', title: 'CSP（1h 灵活段）：边界清单与时间复杂度检查', start: '10:45', end: '11:45', reason: '检查 long long、多测清空等高频坑点' },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 提前赴考调试环境', start: '11:45', end: '13:00', reason: '提前到场熟悉 IDE 与编译选项' },
    { sourceType: 'routine', sourceId: 'nb-exam-csp', title: '【考试】CCF CSP 认证', start: '13:00', end: '18:00', reason: '周日下午 CSP 正式认证，考完即收官', locked: true },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息恢复', start: '18:00', end: '19:00', reason: '补充体力' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-qt', title: 'Qt 答辩冲刺彩排（3h）：全流程演示 + 讲稿 + 追问预案', start: '19:00', end: '22:00', reason: 'Qt 答辩收官彩排（累计 8.5h，达 8–10h 目标）' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组日常保持（1h）：轻量复盘后早睡', start: '22:15', end: '23:15', reason: '保持每日计组手感，备战明早答辩' },
  ]);

  // 12.14 (周一)：早上 Qt 答辩 + 三连考后缓冲
  schedulesByDate['2026-12-14'] = buildDailyPlan('2026-12-14', nowIso, [
    { sourceType: 'routine', sourceId: 'nb-exam-qt', title: '【答辩】Qt 课程答辩', start: '08:30', end: '11:30', reason: '周一早上 Qt 答辩，完成后第一阶段全面收官', locked: true },
    { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 三连考后深度午休恢复', start: '11:30', end: '15:00', reason: '连续完成六级、CSP、Qt 后的必要休整' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组日常保持（1.5h）：整理章节清单与复习资料', start: '15:00', end: '16:30', reason: '为周二起 5h/天高强度计组复习做好铺垫' },
    { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: '物理预热摸底（1.5h）：盘点考试范围与习题资料', start: '16:45', end: '18:15', reason: '为周二起 3h/天物理复习做好准备，晚间充分休息' },
  ]);

  // 第二阶段：12.15 (周二) – 12.20 (周日)：计组 5h + 物理 3h
  const stage2Topics: Record<string, { coaAm: string; coaPm: string; phy: string }> = {
    '2026-12-15': {
      coaAm: '计组（2.5h）：数据表示、定浮点运算与运算器',
      coaPm: '计组（2.5h）：运算器真题与计算题强化（满 5h）',
      phy: '物理（3h）：第 1 轮章节公式梳理与基础例题',
    },
    '2026-12-16': {
      coaAm: '计组（2.5h）：存储系统（主存扩展、Cache 映射）',
      coaPm: '计组（2.5h）：Cache/虚存大题刷题强化（满 5h）',
      phy: '物理（3h）：第 1 轮章节公式梳理与基础例题',
    },
    '2026-12-18': {
      coaAm: '计组（2.5h）：CPU 结构、指令周期与数据通路',
      coaPm: '计组（2.5h）：流水线冒险与性能计算大题（满 5h）',
      phy: '物理（3h）：第 1 轮章节梳理与课后题巩固',
    },
    '2026-12-19': {
      coaAm: '计组（2.5h）：总线与 I/O 系统核心考点',
      coaPm: '计组（2.5h）：完整模拟套卷（1 套）限时实战（满 5h）',
      phy: '物理（3h）：阶段错题复盘与薄弱章节补漏',
    },
    '2026-12-20': {
      coaAm: '计组（2.5h）：考前完整模拟卷（1 套）+ 批改',
      coaPm: '计组（2.5h）：全书错题与易混概念总复盘（满 5h）',
      phy: '物理（3h）：常规题型巩固（22:00 准时早睡备考计组）',
    },
  };

  for (const [date, topic] of Object.entries(stage2Topics)) {
    schedulesByDate[date] = buildDailyPlan(date, nowIso, [
      { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: topic.coaAm, start: '09:00', end: '11:30', reason: '第二阶段计组 5h/天（上午 2.5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休', start: '11:30', end: '14:00', reason: '午间休整' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: topic.coaPm, start: '14:00', end: '16:30', reason: '第二阶段计组 5h/天（下午 2.5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '休息运动 + 晚饭', start: '16:30', end: '19:00', reason: '大脑切换缓冲' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: topic.phy, start: '19:00', end: '22:00', reason: '第二阶段物理 3h/天' },
    ]);
  }

  // 12.17 (周四)：第 16 周早英语课 → 11:00 开学
  schedulesByDate['2026-12-17'] = buildDailyPlan(
    '2026-12-17',
    nowIso,
    [
      { sourceType: 'routine', sourceId: 'nb-routine-dec-thu-eng', title: '英语课 + 10:00 回宿舍休整', start: '08:00', end: '11:00', reason: '周四早英语课，11:00 开始学习（若第 16 周已停课可提前至 09:00）' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组（1.5h）：指令系统与寻址方式梳理', start: '11:00', end: '12:30', reason: '第二阶段计组 5h/天（上午 1.5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休', start: '12:30', end: '14:00', reason: '午间休整' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组（1.75h）：寻址与指令格式计算训练', start: '14:00', end: '15:45', reason: '第二阶段计组 5h/天（下午第 1 段）' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-coa', title: '计组（1.75h）：指令大题与真题强化（满 5h）', start: '16:00', end: '17:45', reason: '第二阶段计组 5h/天（下午第 2 段）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息', start: '17:45', end: '19:00', reason: '晚间用餐休息' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: '物理（3h）：第 1 轮章节梳理与课后题巩固', start: '19:00', end: '22:00', reason: '第二阶段物理 3h/天' },
    ],
    ['提示：若本校第 16 周为 12.7–12.13，则 12.17 上午已停课，可将计组提前至 09:00 开始。'],
  );

  // 12.21 (周一)：计组考试 + 启动物理/英语/ACM
  schedulesByDate['2026-12-21'] = buildDailyPlan(
    '2026-12-21',
    nowIso,
    [
      { sourceType: 'routine', sourceId: 'nb-exam-coa', title: '【考试】计算机组成原理（含考前保温）', start: '08:30', end: '12:00', reason: '12.21 计组考试，考完彻底收官（具体开考时段可按准考证微调）', locked: true },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 考后午休恢复', start: '12:00', end: '14:30', reason: '考完计组稍作恢复，准备切换至物理+英语+ACM 阶段' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: '物理（3h）：考后过渡复习与专题梳理', start: '14:30', end: '17:30', reason: '计组考完当天先做 3h 过渡（精力充沛可加至 5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息放松', start: '17:30', end: '18:45', reason: '晚间用餐' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-english', title: '英语（1h 分段）：梳理期末范围与核心词汇', start: '18:45', end: '19:45', reason: '计组考完启动英语 1h 分段备考' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-acm', title: 'ACM（2h 整段 · 第 1 次）：恢复手感专题刷题', start: '20:00', end: '22:00', reason: '计组考完启动 ACM 两天一次 2h 整段训练' },
    ],
    ['提示：若计组为下午考试，可将物理 3h 挪至上午或次日补齐，并将 ACM 周期顺延一天至 12.22 / 12.24 / 12.26。'],
  );

  // 第三阶段：12.22 (周二) – 12.27 (周日)：彻底无课，物理 5h + 英语 1h×2 + ACM（12.23/12.25/12.27）
  const acmDays = new Set(['2026-12-23', '2026-12-25', '2026-12-27']);
  const stage3Dates = ['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'];
  let acmCount = 1;

  for (const date of stage3Dates) {
    const hasAcm = acmDays.has(date);
    if (hasAcm) acmCount += 1;

    const seeds: BlockSeed[] = [
      { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: '物理（2.5h 上午段）：重难点专题与综合大题', start: '09:00', end: '11:30', reason: '第三阶段物理 5h/天（上午 2.5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-lunch', title: '午饭 + 午休', start: '11:30', end: '13:30', reason: '午间休整' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-english', title: '英语（1h · 第 1 段）：词汇 / 阅读 / 听力专项', start: '13:30', end: '14:30', reason: '英语每天 2h，严格按 1h 周期分段' },
      { sourceType: 'main_task', sourceId: 'nb-main-dec-physics', title: '物理（2.5h 下午段）：历年真题 / 套题强化（满 5h）', start: '14:45', end: '17:15', reason: '第三阶段物理 5h/天（下午 2.5h）' },
      { sourceType: 'routine', sourceId: 'nb-routine-dec-dinner', title: '晚饭 + 休息运动', start: '17:15', end: hasAcm ? '18:45' : '19:00', reason: '晚间放松与体能恢复' },
      {
        sourceType: 'main_task',
        sourceId: 'nb-main-dec-english',
        title: '英语（1h · 第 2 段）：翻译 / 写作 / 错题复盘（满 2h）',
        start: hasAcm ? '18:45' : '19:00',
        end: hasAcm ? '19:45' : '20:00',
        reason: '英语每天 2h 第 2 段（1h）',
      },
    ];

    if (hasAcm) {
      seeds.push({
        sourceType: 'main_task',
        sourceId: 'nb-main-dec-acm',
        title: `ACM（2h 整段 · 第 ${acmCount} 次）：专题刷题 / VP 模拟`,
        start: '20:00',
        end: '22:00',
        reason: 'ACM 两天一次 2h 整段训练（12.21 / 12.23 / 12.25 / 12.27）',
      });
    }

    schedulesByDate[date] = buildDailyPlan(date, nowIso, seeds);
  }

  return validateNotebookData({
    schemaVersion: 1,
    updatedAt: nowIso,
    routines,
    phaseSpec: {
      phaseTitle: '12.10–12.27 阶段考试与期末复习计划',
      startDate: DECEMBER_PLAN_START,
      endDate: DECEMBER_PLAN_END,
      guidelineNote:
        '阶段一（12.10–12.14）：六级/CSP 每天 3h（2h 整段+1h 灵活）、Qt 累计 8.5–9.5h、计组每天 1–1.5h；阶段二（12.15–12.20）：计组 5h/天 + 物理 3h/天；阶段三（12.21–12.27）：计组考完后物理 5h/天 + 英语 1h×2 分段 + ACM 2h 整段两天一次。16 周结束后彻底无课。',
      dayStart: '08:00',
      dayEnd: '23:30',
      preferredDeepWorkPeriod: 'morning',
      minMainTaskBlockMinutes: 60,
      maxMainTaskBlockMinutes: 150,
      breakBetweenBlocksMinutes: 15,
      dailyMainTaskTargetMinutes: 480,
      reserveErrandWindowMinutes: 30,
      highFocusCutoffTime: '22:00',
      batchSmallTasks: true,
      updatedAt: nowIso,
    },
    mainTasks,
    smallTasks: [],
    schedulesByDate,
  });
}
