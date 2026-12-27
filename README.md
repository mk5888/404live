# 拉清单 · 落马官员与表态语录档案（404live）

> 按公开通报与报道整理的落马官员索引、分类统计，以及各级单位对官员查处决定的「表态声明」档案。

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
![Static Site](https://img.shields.io/badge/site-static%20HTML%2BJSON-informational)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-mk5888.github.io%2F404live-2ea44f)

| 项目 | 网址 |
| --- | --- |
| 线上主站（canonical） | https://404live.eu.cc/ |
| GitHub Pages 镜像 | https://mk5888.github.io/404live/ |
| 源代码仓库 | https://github.com/mk5888/404live |

## 项目定位

「拉清单」是一份公开资料的索引：把中央纪委国家监委及各级纪委监委的通报、权威媒体报道和中文维基百科的历史名单汇总成可筛选的表格，并为每一条附上原始来源链接；另外单设「表态声明」栏目，记录各省市、部委、国企对下属官员被查的公开表态。

本站是纯静态网站（`index.html` + `app.js` + JSON 数据），无后端、无追踪脚本。GitHub Pages 版本由洛杉矶 VPS 自动同步，页面内所有资源均使用相对路径，在 `/404live/` 子路径下可完整运行。

## 核心功能

- **总览**：落马官员总数、年度分布、分类占比、级别分布、地区分布与最新条目。
- **官员名单**：按姓名、职务、级别、系统、地区、状态搜索与筛选，可按公布日期排序；每条附「通报原文 / 名单来源」链接。
- **表态声明**：按单位类型筛选，查看发声单位、涉及官员、处理阶段、会议日期、报道日期与原文链接。
- **数据说明**：完整列出覆盖范围、口径与已知限制。
- **深色/浅色主题**：跟随系统偏好。

## 数据概况（快照：2026-12-27 UTC）

| 指标 | 数值 |
| --- | --- |
| 落马官员（`data/officials.json`） | **833** 位 |
| 日期范围 | 2012-12-06 — 2026-12-23 |
| 地区 | 33 个省级地区 |
| 分类（10 类） | 地方党政 241、人大政协 186、军队 98、国企央企 86、中央和国家机关 68、政法系统 59、金融系统 33、其他 24、纪检监察系统 20、高校科研医疗 18 |
| 级别（部分） | 副部级 380、正部级 66、少将（军衔）35、上将（军衔）19、省管干部（栏目口径）21，余为其他/待核实 |
| 表态声明（`data/statements.json`） | **36** 条（地方党委政府 14、地方党政机关 14、国企央企金融 5、中央部门 3） |
| 自动增量条目（`data/additions.json`） | 242 条 |
| 状态更新（`data/status_updates.json`） | 3 条 |

## 数据文件与字段

| 文件 | 说明 | 大小 |
| --- | --- | --- |
| `index.html` | 页面结构 | ~6.5 KB |
| `app.js` | 前端逻辑（加载、渲染、筛选、排序） | ~7.3 KB |
| `style.css` | 样式 | ~11 KB |
| `title.woff2` | 标题字体（子集化） | ~19 KB |
| `data/officials.json` | 落马官员主表（含 `additions.json` 合并） | ~765 KB |
| `data/officials_base.json` | 基础表（历史索引 + 首批官网通报） | ~601 KB |
| `data/additions.json` | 自动增量合并的条目 | ~143 KB |
| `data/statements.json` | 「表态声明」记录 | ~24 KB |
| `data/stats.json` | 预计算的分类/年份/级别/地区统计 | ~6 KB |
| `data/meta.json` | 数据版本、覆盖范围、采集状态 | ~1 KB |
| `data/status_updates.json` | 已有个案的状态补充 | ~1 KB |
| `ads.json`、`ad.js` | 页面底部推广卡片配置与脚本 | — |
| `拉清单_落马官员整理.xlsx` | 同一份官员名单的 Excel 版本（供下载与核对） | ~118 KB |

### `data/officials.json[]`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 姓名 |
| `title` | string | 职务（通报原文表述） |
| `level` | string | 级别（如 副部级／正部级／少将（军衔）／职级未核实等） |
| `category` | string | 系统分类（10 类，按职务文字自动归类） |
| `region` | string | 地区 |
| `date` | string | 公布日期（`YYYY-MM-DD`） |
| `status` | string | 通报所列状态（审查调查／处分／判决等原文摘要） |
| `source` | string | 来源类型描述 |
| `urls` | string[] | 来源链接（通报原文、名单来源） |
| `source_note` | string | 补充说明（职级依据、地区口径等） |
| `id` | string | 条目唯一标识 |

### `data/statements.json[]`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识 |
| `date` | string | 会议日期 |
| `published` | string | 报道日期 |
| `org` | string | 发声单位 |
| `type` | string | 单位类型（地方党委政府／地方党政机关／国企央企金融／中央部门） |
| `target` | string | 涉及官员 |
| `stage` | string | 处理阶段（审查调查／处分等） |
| `title` | string | 报道标题 |
| `excerpt` | string | 表态内容摘录 |
| `url` | string | 原文链接 |
| `media` | string | 报道媒体 |
| `verified` | boolean | 是否已核读到正文 |

### `data/stats.json`

```json
{ "total": 833, "categories": {...}, "years": {...}, "levels": {...}, "regions": {...}, "category_year": {...}, "statements_total": 10 }
```

`statements_total` 为早期字段，表态声明的实际条数以 `data/statements.json` 长度为 准（36 条）。

## 数据来源与口径

- **来源**：中央纪委国家监委通报（经新华网等转载）、省市纪委监委通报、新华社/人民网等公开报道，以及中文维基百科「十八大后落马官员」与军队名单（历史索引）；上游索引同步自 `laqingdan.luke.us.eu.org`。
- **覆盖范围**：历史索引以副部级及以上和军队为主，处级尚未系统覆盖；省市县纪委的历史数据尚未系统接入。不是全国落马官员总人数。
- **不是有罪名单**：每条保留原来源所列的审查调查、处分或判决状态；被调查不等于被逮捕，更不等于已被判有罪，涉事人员以有权机关最终认定为准。
- **日期**：为名单列示的公布日期，可能是处分日期，不承诺为首次被查日期；按年统计不是当年实际被查人数。
- **分类与级别**：县处级、军衔与行政级别不做换算；系统分类为按职务文字自动归类，仅供浏览。

## 自动更新机制

| 工作 | 排程（服务器时区 America/New_York） | 说明 |
| --- | --- | --- |
| 上游增量同步 | `0 */3 * * *`（每 3 小时） | `/opt/laqingdan/auto.py`：拉取上游新官员与表态 → 重建 `www/` |
| GitHub 镜像同步 | 每 2 小时 | 自动同步任务从公开主站抓取最新静态档（剥除 Cloudflare beacon、改相对路径），有变更才 commit & push 到 `main` |

- 本仓库是洛杉矶 VPS 上原始站点的**镜像快照**；请勿直接提交自动生成的数据文件，变更会在下次同步时被覆盖。
- GitHub Pages 每次 push 后自动重新构建（通常数十秒至一两分钟）。
- 错漏或补充线索，欢迎在 [Issues](https://github.com/mk5888/404live/issues) 提出。

## 免责声明

本站内容整理自中央纪委国家监委、各级纪委监委通报及公开媒体报道，仅作资料索引与公共讨论之用，不构成法律意见或事实认定；涉事人员以有权机关最终认定为准。如有错漏，欢迎指正。

## 授权

- 本站的数据整理、编纂与前端代码以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权释出，欢迎注明出处后引用、转载与研究使用。
- 原始通报与报道的著作权归原发布机构与媒体所有，本站仅收录链接与摘要性整理。

## 404 系列

| 站点 | 主站 | GitHub Pages |
| --- | --- | --- |
| 拉清单（本专案） | https://404live.eu.cc/ | https://mk5888.github.io/404live/ |
| 大撒币 | https://live404.eu.cc/ | https://mk5888.github.io/live404/ |
| 食安404 | https://food404.eu.cc/ | https://mk5888.github.io/food404/ |
| 记忆404 | https://memorie.eu.cc/ | https://mk5888.github.io/memorie/ |

---

## English Overview

**404live — "La Qingdan": a public archive of fallen officials and official statements.** A static site indexing 833 officials removed from office in China (2012–2026) with rank, category, region, date, status and source links, plus 36 records of official "loyalty statements" issued by party/government bodies and state-owned enterprises. It is an index compiled from public disciplinary notices, media reports and Wikipedia lists — not a verdict, and not a complete count. The GitHub Pages copy is auto-synced every two hours from the origin VPS. Data compilation and site code are licensed CC BY 4.0.
