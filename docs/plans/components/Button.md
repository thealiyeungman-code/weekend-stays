---
kind: component
component: Button
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 4
---

# Button 元件實作計畫

> 結果狀態：`PLAN_REVIEW_REQUIRED`。本文件只整理已讀原稿、現有程式與待確認契約；尚未修改元件、CSS、stories、token 或設定。

## 1. 請求與適用規則

- 請求：把 Figma `Buttons` 區後半的 Primary、Secondary、Tertiary 狀態做完，沿用既有 Button，排除 `Links`。
- 入口節點：`238:2812`；父區塊：`232:1522`。
- 讀取方式：Figma Desktop MCP；完整讀取 `238:2807` 至 `238:2854` 的 48 個 Button instance。快取時間為 2026-12-07，後續完整讀取見工作階段記錄。
- 已讀規則：`docs/ai-component-workflow.md` v1.0，R01～R09；`docs/ai-design-system-spec.md` v1.1，G02～G07、C03～C12、V01～V05。
- 現有 CSS guard：G1～G16；元件只能參照 semantic／layout token，生成物不可直接修改。
- 現有專案不是 Git repository；實作時以本計畫、現有檔案與 guard 為變更邊界。

## 2. 元件角色與 AI 解讀

| 項目 | 已確認事實 | AI 解讀 | 使用者決定 |
|---|---|---|---|
| 角色 | Figma 是可點擊的操作按鈕，文字為 `Button` | 修改既有 `Button`，保留原生 `<button>` | Q-01／Q-02 |
| 可點區域 | 整個 520×47 或 Small 元件都是按鈕表面 | 整個元件觸發 `onClick`，不新增內部假按鈕 | Q-02 |
| 鍵盤 | 現有原生 button 支援 Tab／Enter／Space | 保留瀏覽器原生鍵盤行為 | Q-02 |
| Focus | 三種 variant 都有獨立 Focus 外觀 | 以 `:focus-visible` 呈現，不用 `state` prop | Q-02 |
| Disabled | Figma 有 Disabled 視覺 | 用原生 `disabled`，阻止 click、focus 與 callback | Q-02 |
| Loading | Figma 有 Loading 視覺，內容替換為 36×8 三點 | 需新增持續狀態 `loading`；loading 時不可再次觸發 | Q-02 |

## 3. 既有元件與變更範圍

- 現有原稿：`src/components/Button/Button.tsx`、`Button.css`、`Button.stories.tsx`、`Button.figma.tsx`、`index.ts`。
- 現有 API：`variant: primary | secondary | outline | tertiary`、`size: l | m | s`、`hasIcon`，並繼承標準 `ButtonHTMLAttributes<HTMLButtonElement>`。
- 現有 story 仍使用範例 Figma URL，不是這個檔案。
- Figma 實際只有 Primary、Secondary、Tertiary；`outline` 不在本區塊，但已有公開 API，不能任意刪除。
- Figma 的寬度是 Full Width，實際指定 520px；Small 以水平 padding 24px 和 13px 字級形成約 91px 寬。現有 `l/m/s` 只控制高度，無法表達此寬度契約。
- 預計修改：既有 `Button.tsx`、`Button.css`、`Button.stories.tsx`、`Button.figma.tsx`；必要時先依核准的 token 計畫更新 `.ds/source.json`、`.ds/semantic.json` 並重新生成 token。`index.ts` 只在公開 type 增加時更新。
- `outline` 的既有視覺與使用方式保留，沒有 Figma 原稿可驗證；不把它假裝成新設計的已完成狀態。

## 4. Nested parts

請求節點本身就是 Button，不包含應拆成其他 kit component 的直接子 instance。Secondary 的 Camera、Tertiary 的 icon、Loading 的三點都是 Button 內部圖層／asset，不是獨立 kit 元件。

- 已確認沒有直接 nested kit instance；圖示與 loading 圖層直接由 Button 依原稿繪製。

## 5. Figma 狀態與尺寸

Figma 不是完整笛卡爾乘積，而是逐個節點列出實際存在的組合。下列每一列合併同 variant／state／尺寸中只有圖示開關不同的節點；未列出的組合不可自行補造。

| 節點／組合 | 讀取事實 | 事件 | 外觀差異 | 圖示 | 程式契約 | 已確認 |
|---|---|---|---|---|---|---|
| 238:2812、2813／Primary Default／Full、Small | 520×47；Small 約 91×48 | 預設 | 徑向漸層；白字 16／13px；圓角 8px；垂直 padding 14／16px | 無 | `variant="primary"`＋尺寸契約 | 是 |
| 238:2807、2808／Primary Hover／Full、Small | 同尺寸 | `:hover` | 漸層停止點反轉並換色；白色文字 | 無 | CSS pseudo-class | 是 |
| 238:2810、2811／Primary Pressed／Full、Small | Full 寬度縮成 488px | `:active` | 疊加 `rgb(235,76,96)` 與反向漸層 | 無 | CSS `:active` | 是 |
| 238:2816、2817／Primary Focus／Full、Small | 外框 528×55；Small 約 99×56 | `:focus-visible` | `#222222` 外殼、padding 4px、圓角 12px；內層 2px `#D3D3D3` 邊框、漸層、圓角 8px | 無 | CSS `:focus-visible` | 是 |
| 238:2814、2815／Primary Loading／Full、Small | Full 高 47px；Small 高 48px | `loading` | `#DDDDDD`；文字消失；中央 36×8 三點 | Loading asset | `loading` prop／`aria-busy` | 待 Q-02 |
| 238:2818、2809／Primary Disabled／Full、Small | `#DDDDDD` 底；文字仍為白色 | `disabled` | 底色由漸層改為 `#DDDDDD` | 無 | 原生 `disabled` | 是 |
| 238:2819～2827、2853／Secondary Full | `#222222`；Focus 有 4px 外殼與 2px `#D3D3D3` 內框；Pressed 寬 488px；Disabled 變 `#DDDDDD` | 預設／hover／active／focus／loading／disabled | 各狀態如上；Hover 顏色未變化 | Off；On 為 16px Camera | `variant="secondary"`、`hasIcon` | 待 Q-02 |
| 238:2828～2832、2854／Secondary Small | 水平 padding 24px、垂直 16px、13px 字；其餘與 Full 對應 | 同上 | 無觀察到的 Icon＋Small Default 原稿 | 受限於已讀節點 | `size` 必須能表達 Small | 待 Q-02 |
| 238:2840、2841／Tertiary Default／Full、Small | 透明底、1px `#222222` 邊框、`#222222` 文字、圓角 8px | 預設 | Full／Small 間距與字級變化 | Off；Full On 有 24px icon | `variant="tertiary"` | 是 |
| 238:2842、2843／Tertiary Hover／Full、Small | 邊框與文字同預設 | `:hover` | 疊加 `rgba(34,34,34,0.05)` | Off／Full On | CSS pseudo-class | 是 |
| 238:2844、2845／Tertiary Pressed／Full、Small | Full 寬度縮成 489px | `:active` | 同 Hover 的 5% 疊色 | Off／Full On | CSS `:active` | 是 |
| 238:2846、2850、2851／Tertiary Focus | Full 邊框變成 2.5px `#222222`；Small 讀到 1px 邊框＋5% tint | `:focus-visible` | 不新增外層 wrapper | Off／Full On | CSS `:focus-visible` | 是 |
| 238:2837、2854／Tertiary Disabled | `#DDDDDD` 底；Small 由 Secondary disabled 尺寸組成 | `disabled` | 原稿沒有清楚的 disabled 深色文字契約 | 受限於已讀節點 | 原生 `disabled` | 待 Q-02 |
| 238:2838、2839、2852／Tertiary Loading | `#DDDDDD`；文字消失；36×8 三點 | `loading` | Full 與 Small 高度不同 | Loading asset | `loading` prop／`aria-busy` | 待 Q-02 |

- Focus 範圍：Primary／Secondary 是「外層深色 wrapper＋內層按鈕」；Tertiary 是增加同一按鈕的邊框厚度，不能把三者套成同一個 ring。
- Figma 未見 `outline`、`L/M` 的對應原稿；不得補造。
- 全部 48 個 Button 節點已成功讀取；本計畫把同 variant／state 的重複像素組合併列。

## 6. 顏色、Alpha 與 Token 對應

目前已匯入的 Figma primitive 只有：

| Primitive | 值 |
|---|---|
| `shade-01` | `#FFFFFF` |
| `shade-02` | `#222222` |
| `shade-02-5` | `#222222`（Figma 名稱標示 5%，MCP 值沒有 alpha） |
| `neutral-02` | `#EBEBEB` |
| `neutral-03` | `#DDDDDD` |
| `neutral-04` | `#D3D3D3` |
| `neutral-07` | `#717171` |
| `link` | `#004CC4` |

| 元素／狀態 | Figma 原值／變數 | 現有 primitive | 現有 semantic | 狀態 |
|---|---|---|---|---|
| Primary Default | 徑向漸層 `rgb(211,55,83)` → `rgb(209,54,96)` → `rgb(199,45,101)`；`Gradient 02` 未回傳值 | 無 | 無 gradient token | 需新增精確來源與 token |
| Primary Hover | `rgb(199,45,101)` → `rgb(210,55,96)` → `rgb(210,55,85)` | 無 | 無 | 需新增 |
| Primary Pressed | `rgb(235,76,96)` 疊加反向徑向漸層 | 無 | 無 | 需新增 |
| Primary Focus | `#222222` wrapper；`#D3D3D3` 2px border | `shade-02`、`neutral-04` | 角色仍缺失 | 需 token 計畫 |
| Loading／Disabled | `#DDDDDD` | `neutral-03` | 角色仍缺失 | 需 token 計畫 |
| Secondary Default/Hover/Focus/Loading | `#222222` | `shade-02` | 角色仍缺失 | 需 token 計畫 |
| Secondary Disabled | `#DDDDDD` | `neutral-03` | 角色仍缺失 | 需 token 計畫 |
| Tertiary Default | 透明底、`#222222` border/text | `shade-02` | 角色仍缺失 | 需 token 計畫 |
| Tertiary Hover/Pressed | `rgba(34,34,34,0.05)` | `shade-02-5` 名稱相符，但匯入值遺失 alpha | 不可直接使用 | 需精確 alpha primitive |
| 全部 Button 文字 | `#FFFFFF`（Primary／Secondary）；`#222222`（Tertiary） | `shade-01`、`shade-02` | `on-primary`、`text` 未定義 | 需 token 計畫 |

- 元件 fill 與父畫布背景分開處理；父背景目前以 Figma 原稿為準，不能把 `#EBEBEB` 或白色直接寫進 Button。
- `color-mix`、最接近色與改寫共用 semantic 都禁止。
- 目前 `.ds/semantic.json` 沒有角色；`src/tokens/tokens.css` 因此缺少 16 個 semantic 色彩別名，token guard 會失敗。
- 計畫：先建立／核准 `docs/plans/tokens.md`，把精確漸層、alpha、Button 使用色加入 primitive；再以核准的 semantic／gradient 角色重新生成 token。

## 7. 原稿圖示與 Asset

| Asset | 原稿 URL／節點 | 尺寸／外觀 | 出現狀態 |
|---|---|---|---|
| Secondary Camera | `http://localhost:3845/assets/fd125fd16c5d01bdda515b42703ffed0b49dd345.svg`；節點 238:2204 等 | 16×16；白／currentColor 對應原稿 | Secondary `hasIcon=true` 的已讀狀態 |
| Tertiary icon | `http://localhost:3845/assets/a652064d47e2d671bb79d9712e1c9831d43e3a67.png`；節點 245:3539 等 | 24×24 slot；圖層裁切 | Tertiary `hasIcon=true` 的 Full 狀態 |
| Loading ellipses | `http://localhost:3845/assets/aac50ea5f69a7e204abc19c298f98def10992264.svg`；節點 238:2170 等 | 36×8 | Loading |

Secondary icon 是 SVG，實作時應取回原始向量並轉成 `<svg>` JSX；Tertiary 原稿是 PNG／裁切圖層。不得拿通用的星號、箭頭或其他 icon 代替。若 asset 在實作時已無法取得，該 variant 必須回報 `BLOCKED_INPUT`。

## 8. 公開 API 與行為

| Prop／事件 | 現況與原稿依據 | 建議契約 | 鍵盤／disabled | 確認 |
|---|---|---|---|---|
| `variant` | 現有 Primary／Secondary／Outline／Tertiary；Figma 只有前三種 | 保留現有值；本範圍更新三種 Figma variant，Outline 保留 | 統一原生 button | Q-01 |
| `size` | 現有 `l/m/s` 只調高度；Figma 是 Full Width／Small | 方案 A：新增 `full`、`small` 值並保留 `l/m/s`；方案 B：另加 `fullWidth` prop | 原生 button | Q-02 |
| `hasIcon` | 現有 boolean，但沒有 icon prop | 依 variant 顯示該 variant 的原稿圖示 | icon 為裝飾、不可 Tab | Q-02 |
| `loading` | 新 API，Figma Loading 有文字消失、三點、禁止再按 | 新增 `loading?: boolean`；`aria-busy`，不觸發 onClick | loading 不得接受 click | Q-02 |
| `disabled` | 標準 HTML 屬性 | 原樣傳入 `<button disabled>` | 不可 Tab、不可 click | 是 |
| `onClick` | 現有標準屬性 | 保留 callback；非 loading／disabled 時執行 | Enter／Space 原生 | 是 |
| `type` | 現有預設 `"button"` | 保留，避免意外 submit | 原生 | 是 |
| `focus-visible` | Figma 三種不同的 Focus 外觀 | 以 CSS pseudo-class 呈現 | Tab／程式 focus 由瀏覽器判定 | 是 |

## 9. Q&A

| 問題 ID | 未定事項 | 選項與影響 | 使用者答案 | 狀態 |
|---|---|---|---|---|
| Q-01 | 本次要只做入口 `238:2812`，或把 48 個 Primary／Secondary／Tertiary 節點全部做完？ | A（推薦）：全部 48 個 Button 節點，排除 Links；B：只做 Primary Default Full Width | 未回答 | open |
| Q-02 | Button API 如何承受 Figma 的 Full Width／Small、icon、Loading 與 width reflow？ | A（推薦）：保留現有 API，新增 `size="full"/"small"`、`loading`，並精確保留 Pressed 寬度變化；B：只更新既有 variant 色彩，不加尺寸／loading，進度較小 | 未回答 | open |
| Q-03 | 漸層與 5% tint 沒有可用的 Figma variable，是否以原稿精值加入 token 輸入？ | A（推薦）：新增三組徑向漸層、Pressed 疊色、`rgba(34,34,34,0.05)` 的 primitive／semantic，再重建 token；B：先停在 `BLOCKED_INPUT`，等你把這些值改成 Figma 命名變數 | 未回答 | open |
| Q-04 | Figma 文字 style 的 `lineHeight: 100` 沒有單位，不能自行判斷。 | A（推薦）：視為 100%（`line-height: 1`）；B：視為 100px；C：沿用瀏覽器 `normal`（與 raw style 衝突） | 未回答 | open |

未回答前不修改實作；Q-01、Q-02 確定後才進入元件實作，Q-03 還必須先產生 token 計畫並再次核准，Q-04 才可寫入文字 CSS。

## 10. 驗證計畫

| 驗證 | 原稿期望 | 方法 |
|---|---|---|
| 48 個 Figma 組合 | 每個實際存在的 variant／size／state 都有對應 story 或互動狀態 | 對照節點表、Storybook story 與 DOM |
| 基本尺寸 | Full 520×47；Small 對應 padding／13px；Pressed 依原稿寬度變化 | Playwright bounding box |
| Primary 漸層／文字 | 三處徑向漸層、白字、圓角 8px | computed style＋截圖 |
| Secondary | 深色底、Camera 16px、Focus 雙層框、Disabled／Loading | DOM、SVG、截圖 |
| Tertiary | 透明底、1px 邊框、5% hover／pressed、2.5px focus | computed style＋截圖 |
| 真正功能 | click callback、loading 阻擋、disabled 阻擋 | Storybook `fn()`＋`userEvent.click` |
| 鍵盤 | Tab 進出、Enter／Space 觸發、focus-visible | Chromium 實際鍵盤 |
| Token | semantic／gradient 變數存在且解析正確 | `pnpm ds:tokens`、`pnpm ds:guard` |
| Storybook | 所有 story 無 render／play error | `pnpm ai:verify Button` |
| 外觀 | 原稿與 Storybook 同背景、文字、尺寸與狀態 | Chromium 截圖／computed style |

完成前必須執行：

```bash
pnpm ai:check Button
pnpm ai:verify Button
pnpm typecheck
pnpm ds:guard
```

## 11. 使用者審查

- 目前 revision：1。
- 狀態：`review-required`。
- 尚未取得使用者對 scope、API、token 或 line-height 的明確決定。
- 實作前必須把 Q-01～Q-04 的答案寫回本計畫、將 `open_questions` 歸零，並取得明確的 `Approve revision 1` 或同義批准。
