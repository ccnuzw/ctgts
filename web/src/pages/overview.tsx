import { ArrowRightIcon, CheckIcon, CircleDotIcon } from "lucide-react";
import { Link } from "react-router";

import { ChromePill, ChromeSeparator } from "@/components/chrome/chrome";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/** 已经落地的工程能力。文案只说结果，不写实现细节。 */
const READY = [
  "后端分层骨架：router → middleware → handler → service → repository，依赖由 depguard 卡死",
  "前端设计系统：oklch 双主题 token、清透胶囊、统一动效参数",
  "代码规范带可检查项，自动守卫补齐静态检查盲区",
  "一条命令运行受影响端的检查，Git hook 可自动执行",
  "发布流程：版本、变更记录与标签由 CI 校验",
];

/** 新业务确认后的通用交付顺序。 */
const NEXT = [
  "确认目标、用户流程与验收标准",
  "记录数据/API 契约，再实现最小垂直切片",
  "覆盖正常、边界和错误路径，并跑受影响端检查",
];

/**
 * 概览页：一屏说清「底座有什么、下一步做什么」。
 */
export function OverviewPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
      <section className="flex flex-col gap-3">
        <ChromePill className="w-fit px-2.5 py-1">
          <CircleDotIcon className="size-3 text-status-success" />
          <span className="text-[0.72rem] text-muted-foreground">业务未定 · 底座就绪</span>
          <ChromeSeparator />
          <span className="text-[0.72rem] text-muted-foreground tabular-nums">v0.1.0</span>
        </ChromePill>

        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          先把地基打牢，再决定盖什么
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          这里没有业务代码，只有骨架、规范和门禁。所有约定都写成了能被自动检查的形式，
          而不是靠自觉。
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button size="lg" nativeButton={false} render={<Link to="/design" />}>
            看设计系统
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link to="/status" />}>
            查运行状态
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "规范类别", value: "7", unit: "组", hint: "架构、错误、测试、工程与 UI" },
          { label: "运行端", value: "2", unit: "端", hint: "backend · web" },
          { label: "自动守卫", value: "3", unit: "道", hint: "响应 · 打印 · 迁移" },
        ].map((item) => (
          <Card key={item.label} className="py-4">
            <CardHeader className="px-4 pb-1">
              <CardDescription className="text-[0.72rem]">{item.label}</CardDescription>
            </CardHeader>
            <CardContent className="px-4">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-semibold tabular-nums">{item.value}</span>
                <span className="text-[0.75rem] text-muted-foreground">{item.unit}</span>
              </div>
              <p className="mt-1 text-[0.72rem] text-muted-foreground">{item.hint}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-[0.9rem]">已就位</CardTitle>
            <CardDescription className="text-[0.75rem]">可以直接拿来用的部分</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {READY.map((item) => (
                <li key={item} className="flex gap-2 text-[0.8rem] leading-relaxed">
                  <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-status-success" />
                  <span className="min-w-0 text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-[0.9rem]">下一步</CardTitle>
            <CardDescription className="text-[0.75rem]">业务确定后按这个顺序走</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="flex flex-col gap-2">
              {NEXT.map((item, index) => (
                <li key={item} className="flex gap-2.5 text-[0.8rem] leading-relaxed">
                  <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-muted text-[0.65rem] tabular-nums text-muted-foreground">
                    {index + 1}
                  </span>
                  <span className="min-w-0 text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
