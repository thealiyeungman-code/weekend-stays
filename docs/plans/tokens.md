---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=320-2280
palette_hash: b4a3b660df27b98c572e942517fbdde31349ddf59d8ca95e951d7b7469062808
content_hash: 836cf9e03c73cad049df90eea6e6e03b65dda32406956b22664af29d6f5c7bab
open_questions: 0
---
# Student color role proposal

Imported source: Airbnb UI Kit Page 22 (`320:2280`), 2026-12-08.

The current Figma page provides exact primitives but no semantic variable collection. The mappings below keep the imported values unchanged and use role names already required by the starter kit. The primary action uses the Figma-named `Primary 02` color; error and discount colors supply the dedicated danger and success roles.

No available imported primitive is named as a warning color or distinct hover/pressed red. To avoid inventing an off-palette color, `primary-hover`, `primary-active`, and `warning` reuse the closest exact approved primitives. Those three mappings are AI proposals for the student to confirm.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | fills-vibrant-use-plus-lighter-darker-quaternary | 320:2280 | #F7F7F7 | Figma page-level light surface primitive |
| surface | shade-01 | 320:2280 | #FFFFFF | White card and component surface |
| surface-raised | shade-01 | 320:2280 | #FFFFFF | Raised content uses the same white surface in this page |
| border | neutral-03 | 320:2280 | #DDDDDD | Standard light border |
| border-strong | neutral-04 | 320:2280 | #D3D3D3 | Stronger divider and focus border |
| text | shade-02 | 320:2280 | #222222 | Primary dark text |
| text-secondary | neutral-07 | 320:2280 | #717171 | Secondary gray text |
| text-disabled | neutral-06 | 320:2280 | #B0B0B0 | Disabled text gray |
| primary | primary-02 | 320:2280 | #FF385C | Airbnb primary action color |
| primary-hover | primary-02 | 320:2280 | #FF385C | Exact available primary color; no separate hover primitive was imported |
| primary-active | primary-02 | 320:2280 | #FF385C | Exact available primary color; no separate pressed primitive was imported |
| on-primary | shade-01 | 320:2280 | #FFFFFF | White content on primary actions |
| danger | error-02 | 320:2280 | #C13515 | Figma error color |
| success | discounts | 320:2280 | #008A05 | Figma positive/discount green |
| warning | primary-02 | 320:2280 | #FF385C | No warning primitive was imported; exact attention color proposal |
| info | link | 320:2280 | #004CC4 | Figma link and informational blue |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 2.02:1 | disabled (exempt) |
| text-disabled | surface | 2.17:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.17:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 3.52:1 | warning |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 3.28:1 | warning |
| warning | surface | 3.52:1 | warning |
| success | bg | 4.23:1 | warning |
| success | surface | 4.53:1 | pass |
| info | bg | 6.92:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Questions

| Question ID | Decision | Student answer | Status |
|---|---|---|---|
| Q-01 | Use the exact imported role mappings above, including the three proposed reuse mappings | Use these roles; Approve token revision 1 (chosen in chat) | resolved |

## Student review

- Use the current Figma page as the color source.
- Student chose the proposed roles and explicitly approved revision 1 in chat.
