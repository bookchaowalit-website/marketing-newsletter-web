# 01 — Business process (As-Is / To-Be)

newsletter คือหน้าคลังจดหมายข่าว ("The Letter") ที่อ่านอย่างเดียวจากสามฉบับตัวอย่างที่เขียนไว้ในโค้ด ผู้เยี่ยมชมค้นหา กรอง และอ่านแต่ละฉบับได้ ไม่มีระบบสมัครสมาชิก ส่งอีเมล หรือ storage

Last reviewed: 2026-11-28 · commit `8b85597`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart LR
  V["Visitor opens the archive"] --> LISTI["3 sample issues from lib/newsletter.ts"]
  LISTI --> FIL["search title, dek, section and filter All, Issue, Essay, Note: only updates the list"]
  FIL -->|"matches"| ENT["entry list"]
  FIL -->|"no match"| EMP["No issues match + Show all issues resets search and filter"]
  ENT -->|"click an issue"| PAGEI["/issues/id static page"]
  PAGEI -->|"unknown id"| NF["404, dynamicParams false"]
  AG["Caller POST /api/mcp"] --> MCP["JSON-RPC: get_all, get_by_id, search over the 3 issues"]
  MCP -->|"unknown id or tool -32602, unknown method -32601, bad JSON -32700"| ERR["JSON-RPC error"]
  ERRS["Browser or server error"] --> SEN["Sentry, errors only, only when NEXT_PUBLIC_SENTRY_DSN is set"]
  DEV["Push to main"] --> CI["CI: shared ci-node + security workflows"]
  DEV --> OWN["Vercel Git link builds every push to main, production updates when the build succeeds (verified 2026-11-28; not gated by CI)"] --> LIVE["Live site: production = main HEAD 50b5d29"]
```

Sources: `components/archive-view.tsx`, `app/issues/[id]/page.tsx`, `lib/newsletter.ts`, `app/api/mcp/route.ts`, `lib/sentry.ts`, `next.config.ts`, `.github/workflows/ci.yml`, `README.md`, `PRODUCT.md`

ข้อเท็จจริงจากโค้ด: ไม่มีการเก็บข้อมูลหรือส่งอีเมล; `/more-projects` เป็น 308 ไป `https://bookchaowalit.com/`; การค้นหา/กรองไม่เปิดฉบับใดโดยอัตโนมัติ ต้องคลิกรายการเพื่อเปิด `/issues/[id]`

## To-Be (PRODUCT.md §Live URL and deploy state)

```mermaid
flowchart LR
  DEV["Push to main"] --> CI["CI: shared ci-node + security workflows"]
  DEV --> VG["Vercel Git deploy on push to main"] --> LIVE["Live site"]
```

ส่วนกระบวนการของแอป (หน้าเว็บและ `/api/mcp`): ไม่มี To-Be ที่เขียนไว้

Sources: `PRODUCT.md`

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | Vercel deploy ด้วย CLI เท่านั้น (Git link ชี้ repo เก่า) ทำให้ push ไป main ไม่ deploy และ live ช้ากว่า main → Vercel Git deploy ทุกครั้งที่ push ไป main | done | owner | `PRODUCT.md` §Live URL and deploy state (owner action D9); Vercel API 2026-11-28: project `bookchaowalit-newsletter-frontend` Git link → `bookchaowalit-website/marketing-newsletter-web`, production branch `main` |
| G2 | ไม่มี To-Be ของกระบวนการแอป (เช่น สมัครรับ ส่งอีเมล) → owner กำหนดหรือยืนยันว่าคงเป็นหน้าอ่านตัวอย่าง | decide | owner | `PRODUCT.md` §What does not work |

## Open questions

- Known limits ใน `PRODUCT.md` (ลิงก์ All issues ล้างคำค้น, ชื่อ section ไม่ตรงกันระหว่าง chip กับการค้นหา, OG ของหน้า issue) เป็นข้อบกพร่องที่ยังไม่แก้ ไม่ใช่ To-Be
- ไม่มีคำถามค้างเรื่อง deploy: production = main HEAD 50b5d29 ผ่าน Vercel Git (ตรวจกับ Vercel API 2026-11-28)
