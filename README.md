[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/shisanyue950901-beep/monday-ate-my-alarm/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/leaderboard)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/shisanyue950901-beep/monday-ate-my-alarm/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

# Monday Ate My Alarm: Your Funniest One-Line Excuse

> Monday ate my alarm, my keys are in witness protection, and my patience just filed for divorce — I'm on my way.

## 这道题在做什么

一句话微题：周一早上灾难（闹钟、钥匙、耐心全没了）的搞笑借口，一行 ≤160 字符，单独成笑话。

定稿句写死在 `main.ts` 的 `ENTRY` 常量里，逐字不改。程序只做三件事：

1. 用 `node:assert` 断言定稿句非空且长度 ≤ 160 字符，不满足就大声失败。
2. 创建输出目录（`process.env.OUTPUT_DIR`，默认 `/output`）。
3. 把定稿句加一个尾随换行，以 UTF-8 写入 `<OUTPUT_DIR>/entry.txt`，并把定稿句打印到 stdout。

## 怎么跑

```bash
node main.ts
```

本地跑并写到 `./out/entry.txt`：

```bash
OUTPUT_DIR=./out node main.ts
```

## 依赖

只用 Node 标准库（`node:assert/strict`、`node:fs`、`node:path`），零第三方依赖，没有 `package.json`，直接 `node main.ts` 即可运行（Node 24 原生 TypeScript 类型剥离）。

## 字符数

- 定稿句：**111 字符**（含一个 em dash `—` U+2014，撇号为直撇号 `'`；UTF-8 编码 113 字节）
- `entry.txt`：**112 字符**（定稿句 + 尾随换行；UTF-8 编码 114 字节）

---

署名：大肥鱼
