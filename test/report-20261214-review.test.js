import { report } from "../src/app/reportData/healthcare-care-weekly-2026-12-14.js";
import { cleanup, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, expect, it } from "vitest";
import App from "../src/app/ui/App.jsx";

afterEach(() => {
  cleanup();
  window.location.hash = "";
});

it("12月14日週は10テーマ、医療DX更新、AX工程を記録する", () => {
  const themeSection = report.sections.find((section) => section.title === "テーマ別の調査結果");
  const themeText = themeSection?.items.join("\n") ?? "";

  expect(report.id).toBe("healthcare-care-weekly-2026-12-14");
  expect(report.publishedAt).toBe("2026-12-14");
  expect(report.sources.every((source) => source.checkedAt === "2026-12-14")).toBe(true);
  expect(themeSection?.items).toHaveLength(10);
  expect(themeText).toContain("医療DXに関するダッシュボード");
  expect(themeText).toContain("AX社会実装加速化プラン");
  expect(themeText).toContain("今週確認できた重要な新規情報なし");
  expect(report.dashboardMetrics.find((metric) => metric.label === "確認期限")?.value).toBe("12/31");
  expect(report.topicCards.find((topic) => topic.theme === "AI医療・規制")?.sourceType).toBe("一次情報");
});

it("12月14日週の詳細ページに判断ポイント、出典、対応アクションを表示する", () => {
  window.location.hash = "#/reports/healthcare-care-weekly-2026-12-14";
  render(createElement(App));

  expect(screen.getByRole("heading", { name: "医療・介護領域の最新動向調査レポート 2026-12-14週", level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "今週の判断ポイント" })).toBeInTheDocument();
  expect(screen.getAllByText(/2026年12月31日/).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /医療DXに関するダッシュボード/ }).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/病院情報システム等の刷新/).length).toBeGreaterThan(0);
  expect(screen.getByRole("heading", { name: "今週検討すべき対応アクション" })).toBeInTheDocument();
});
