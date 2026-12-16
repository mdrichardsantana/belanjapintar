# BelanjaPintar — UI/UX Design Guide

> **Load this guide only for UI/UX tasks.** It defines the visual and interaction direction for the MVP; it is not a request to build every screen at once.

## 1. Product Experience

**Product:** BelanjaPintar — Smart Shopping Assistant  
**Tagline:** Belanja lebih cerdas. Pengeluaran lebih terkendali.  
**Audience:** People in Indonesia who shop for everyday needs.  
**Platforms:** Android, iOS, Web.  
**Language:** Bahasa Indonesia.  
**Design direction:** Modern, minimal, premium, calm, practical, and trustworthy.

The interface should make three things immediately understandable:

1. What the user plans to buy.
2. How much the shopping list is expected to cost versus the budget.
3. How much has actually been spent after purchases are recorded.

Do not make the app feel like an e-commerce marketplace. Prioritize planning, clarity, and spending control over promotions, product discovery, or sales banners.

## 2. Visual System

### Color tokens

Use semantic tokens rather than scattering raw color values through components.

| Token | Light theme | Purpose |
|---|---|---|
| `primary` | `#15803D` | Main actions, selected states, key brand accents |
| `primaryPressed` | `#166534` | Pressed primary actions |
| `primarySoft` | `#DCFCE7` | Subtle green surfaces and progress backgrounds |
| `navy` | `#0F172A` | Strong headings and dark emphasis |
| `background` | `#F8FAFC` | Main app background |
| `surface` | `#FFFFFF` | Cards, sheets, inputs |
| `text` | `#111827` | Primary text |
| `textMuted` | `#64748B` | Secondary text and helper copy |
| `border` | `#E2E8F0` | Dividers, outlines, input borders |
| `success` | `#16A34A` | Successful completion and positive status |
| `warning` | `#D97706` | Budget approaching limit or caution |
| `danger` | `#DC2626` | Budget exceeded, destructive actions, errors |

Do not rely on color alone to communicate a state; pair it with text, an icon, or another visual cue. Dark theme can be added later; do not invent a second palette until requested.

### Typography

- Use a clean sans-serif system font by default. Use Inter only if it is already included or deliberately added and tested across platforms.
- Establish a clear hierarchy: page title, section title, body, supporting label, numeric value.
- Make prices and budget totals easy to scan; use tabular numerals where supported.
- Avoid tiny text. Secondary labels should remain comfortably readable on mobile.

### Spacing, shape, and elevation

- Base spacing scale: 4, 8, 12, 16, 24, 32.
- Card radius: 16; larger featured surfaces: 20; inputs and buttons: 12.
- Use subtle borders and restrained shadows. Avoid heavy gradients, glassmorphism, excessive blur, and decorative effects.
- Keep layouts spacious but information-dense enough for practical shopping tasks.

## 3. Navigation and Information Architecture

### Mobile

Use a simple bottom tab navigation with four primary destinations:

1. **Beranda** — shopping overview and budget summary.
2. **Daftar Belanja** — lists and list details.
3. **Riwayat** — completed shopping sessions.
4. **Pengaturan** — profile and preferences.

Authentication screens sit outside the main tab navigation. Creating or viewing a list may open a dedicated screen or stack route.

### Web

Use a responsive desktop layout with a left navigation rail/sidebar and a clear content area. Keep the same information architecture and terminology as mobile. Constrain very wide content to a readable maximum width; do not simply stretch mobile cards across an ultrawide screen.

## 4. MVP Screen Requirements

### A. Authentication

- Clear login and registration forms.
- Email and password fields with labels and validation feedback.
- Password visibility toggle where practical.
- Loading and disabled submit states.
- Clear recovery path for forgotten passwords.
- Keep forms focused; avoid promotional content.

### B. Beranda (Dashboard)

Prioritize a quick summary, not a complex analytics dashboard.

Show:
- A friendly greeting when a user name is available.
- Active shopping list summary.
- Current list budget and estimated spend, when available.
- Remaining budget, when available.
- A clear primary action to create or continue a shopping list.
- Recent shopping activity or a useful empty state.

Do not show fabricated values or placeholder statistics that look like real user data.

### C. Daftar Belanja

Show:
- List name.
- Progress such as purchased items / total items.
- Budget and estimated or actual total, where relevant.
- Status (active or completed).
- A clear create-list action.

Provide a useful empty state with one direct call to action when there are no lists.

### D. Detail Daftar Belanja

Show:
- List title and status.
- Budget summary and remaining amount.
- Estimated total for all items.
- Actual spend for purchased items only.
- Items grouped by category when that improves scanning.
- An obvious add-item action.

Each item should communicate:
- Item name.
- Quantity and unit.
- Estimated unit price and estimated subtotal.
- Purchase status.
- Actual unit price input when the item is marked purchased.

Make it quick to check off items while shopping. Avoid opening a complex form for every simple action.

### E. Riwayat

Show completed shopping lists with date, list name, and actual total. Allow opening a history entry to inspect its items. Provide a meaningful empty state.

### F. Pengaturan

Include profile, currency/locale display preference if supported, theme preference when implemented, account actions, and logout. Account deletion must require clear confirmation.

## 5. Budget and Price Presentation

- Currency is IDR and should be formatted consistently using Indonesian locale conventions.
- Do not show fractional Rupiah by default.
- Clearly distinguish **Estimasi** from **Aktual**; never make one look like the other.
- Remaining budget = budget − actual spend when presenting money already spent. Estimated spend must be labeled as an estimate.
- If actual spend exceeds budget, show the over-budget amount and a readable warning. Do not hide negative remaining amounts by silently clamping them to zero.
- If no budget is set, show a prompt to set one rather than displaying a misleading zero-budget warning.
- Do not invent price comparison data, store logos, discounts, or real-time price labels in the MVP.

## 6. Components and Interaction Patterns

Build reusable components where they genuinely reduce duplication:

- Primary, secondary, and destructive buttons.
- Text input and numeric price input.
- Shopping item row.
- Budget summary/progress component.
- List summary card.
- Category label/icon treatment.
- Status badge.
- Empty state.
- Loading skeleton or spinner.
- Inline error and confirmation dialog/bottom sheet.

Interaction rules:
- Give every interactive control a clear label and state.
- Use visible pressed, focused, disabled, and loading states.
- Confirm destructive actions such as deleting a list or account.
- Use optimistic updates only when rollback/error handling is implemented.
- Avoid blocking dialogs for routine actions such as marking an item purchased.
- Keep forms short and validate close to the relevant field.

## 7. Responsive and Accessibility Requirements

- Design mobile-first, then adapt for tablet and desktop.
- Respect safe areas and on-screen keyboards.
- Use touch targets of approximately 44 × 44 points or larger where practical.
- Support keyboard navigation and visible focus on Web.
- Associate form labels and validation messages with their inputs.
- Maintain readable contrast and scalable text.
- Do not encode status using color alone.
- Test narrow mobile widths, tablet widths, and desktop layouts.

## 8. Content and Tone

Use natural, concise Bahasa Indonesia. Keep labels familiar and action-oriented.

Preferred labels:
- Beranda
- Daftar Belanja
- Buat Daftar
- Tambah Barang
- Anggaran
- Estimasi
- Aktual
- Sisa Anggaran
- Sudah Dibeli
- Riwayat Belanja
- Pengaturan

Use friendly and calm language. Avoid exaggerated claims such as “pasti paling murah” or “harga termurah” unless verified data supports them.

## 9. MVP Design Guardrails

Do not add these to MVP UI unless explicitly requested:
- Marketplace product feeds.
- Checkout or payment screens.
- Promotional banners and coupon systems.
- Live store-price comparisons.
- Barcode scanner or receipt OCR flows.
- AI chat interface.
- Family collaboration screens.
- Premium subscription/paywall screens.

## 10. UI Definition of Done

A UI task is complete when:

- It follows the visual tokens and navigation model above.
- It works at the requested mobile and/or web breakpoints.
- Loading, empty, error, and disabled states are handled where relevant.
- Estimasi and Aktual are visually distinct.
- Currency formatting is consistent.
- Interactive elements have accessible labels and usable focus/touch states.
- No mock values are presented as actual user data.
- The agent reports which screens and states were implemented and what was actually tested.
