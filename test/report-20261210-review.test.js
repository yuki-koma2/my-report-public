import { report } from '../src/app/reportData/tech-landscape-weekly-2026-12-10.js';
import { cleanup, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { afterEach, expect, it } from 'vitest';
import App from '../src/app/ui/App.jsx';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

it('12月10日週は7日間の対象期間、一次情報、取得エラーを記録する', () => {
  expect(report.id).toBe('tech-landscape-weekly-2026-12-10');
  expect(report.dashboardMetrics[0]?.caption).toContain('2026-12-03 08:00 JSTから2026-12-10 08:00 JSTまで');
  expect(report.topicCards).toHaveLength(4);
  expect(report.topicCards.filter((card) => card.priority === '高')).toHaveLength(3);
  expect(report.topicCards.find((card) => card.title.includes('PQC'))?.sourceType).toBe('一次情報');
  expect(report.sources.find((source) => source.title === 'ProductZine RSS')?.failureType).toMatch(/^HTTP /);
});

it('12月10日週の詳細ページに判断ポイント、仮説、対応アクションを表示する', () => {
  window.location.hash = '#/reports/tech-landscape-weekly-2026-12-10';
  render(createElement(App));

  expect(screen.getByRole('heading', { name: 'テック情勢週次レポート 2026-12-10週', level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '今週の判断ポイント' })).toBeInTheDocument();
  expect(screen.getAllByText(/ポスト量子暗号/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/2026-12-10/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ProductZine RSS/).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: '今週検討すべき対応アクション' })).toBeInTheDocument();
  expect(screen.getByText('セキュリティ・基盤運用担当')).toBeInTheDocument();
});
