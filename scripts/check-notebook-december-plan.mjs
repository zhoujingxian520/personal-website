import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDecemberExamPlan,
  DECEMBER_PLAN_END,
  DECEMBER_PLAN_START,
} from '../src/lib/notebook/december-plan.ts';
import { validateNotebookData } from '../src/lib/notebook/schema.ts';

test('12.10-12.27 备考计划通过 schema 校验且覆盖全部 18 天', () => {
  const plan = createDecemberExamPlan('2026-12-10T00:00:00.000Z');
  const validated = validateNotebookData(plan);

  assert.equal(validated.phaseSpec.startDate, DECEMBER_PLAN_START);
  assert.equal(validated.phaseSpec.endDate, DECEMBER_PLAN_END);

  const dates = Object.keys(validated.schedulesByDate).sort();
  assert.equal(dates.length, 18);
  assert.equal(dates[0], '2026-12-10');
  assert.equal(dates[dates.length - 1], '2026-12-27');
});

test('每日时间块无重叠，且各科主体任务计划时长与总预估时长一致', () => {
  const plan = createDecemberExamPlan('2026-12-10T00:00:00.000Z');
  const taskMap = new Map(plan.mainTasks.map((t) => [t.id, t]));
  const scheduledByTask = new Map(plan.mainTasks.map((t) => [t.id, 0]));

  for (const [date, daily] of Object.entries(plan.schedulesByDate)) {
    const sorted = [...daily.blocks].sort((a, b) => a.startMinute - b.startMinute);
    for (let i = 0; i < sorted.length; i += 1) {
      const blk = sorted[i];
      assert.ok(blk.endMinute > blk.startMinute, `${date} ${blk.title} 起止时间无效`);
      if (i > 0) {
        assert.ok(
          blk.startMinute >= sorted[i - 1].endMinute,
          `${date} 出现时间块重叠：${sorted[i - 1].title} 与 ${blk.title}`,
        );
      }
      if (blk.sourceType === 'main_task') {
        assert.equal(blk.sourceIds.length, 1);
        const taskId = blk.sourceIds[0];
        assert.ok(taskMap.has(taskId), `${date} 未知主体任务 ID：${taskId}`);
        scheduledByTask.set(taskId, (scheduledByTask.get(taskId) ?? 0) + (blk.endMinute - blk.startMinute));
      }
    }
  }

  for (const task of plan.mainTasks) {
    assert.equal(
      scheduledByTask.get(task.id),
      task.totalEstimatedMinutes,
      `主体任务「${task.title}」的排程总分钟数应与 totalEstimatedMinutes 一致`,
    );
  }
});
