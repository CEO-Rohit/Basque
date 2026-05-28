# EXPERT PROMPT: Basque Manager OS — Module 3 Extension
## Decline Feature: Waitlist & Queue Management

---

## 🎯 CONTEXT

You are extending **Module 3: Waitlist & Queue Management** of the **Basque Manager OS** — the internal operations platform for **Basque Dehradun**, a heritage luxury dining property (basquedehradun.com). This prompt adds the complete **Decline Flow** to the existing waitlist module.

The existing module already renders the queue list, Smart Table Matcher, Add Walk-In Drawer, and real-time simulations. You are **adding** the decline capability as a seamlessly integrated feature — not replacing anything already built.

---

## 🏛️ DESIGN SYSTEM — STRICTLY INHERITED (NO DEVIATION)

All colors, typography, motion, and spacing from the parent module prompt apply without exception:

```css
--basque-cream:       #F5F0E8
--basque-dark-brown:  #2C1A0E
--basque-amber:       #C8852A
--basque-amber-light: #E8A84A
--basque-text-dark:   #1A1008
--basque-text-muted:  #8C7B6A
--basque-border:      #E2D9CA
--basque-white:       #FDFAF5
--basque-teal:        #48B076
--basque-blue:        #4A7AB5
--basque-red-decline: #C04040
--basque-red-soft:    #F9ECEC   /* declined card tint background */
--basque-grey-muted:  #666666
```

**Fonts:** `Cormorant Garamond` (display/serif) · `Cinzel` (labels/buttons) · `Jost` (body/UI)

**Motion easing:** `cubic-bezier(0.25, 0.46, 0.45, 0.94)` at 280–350ms for all transitions

**Shadows:** warm diffuse only — `box-shadow: 0 4px 24px rgba(44, 26, 14, 0.10)`

---

## 📋 DECLINE FEATURE — FULL SPECIFICATION

### What "Decline" Means in Basque Context

When all tables are occupied, no suitable section is available, capacity cannot be met, or the property is at full operational load, the floor manager needs to gracefully decline a waiting guest and log the reason. The decline must:

1. Capture a structured reason (not free-text alone — logged for analytics)
2. Optionally offer the guest an alternative (callback time, different date)
3. Log the decline with timestamp, reason, and manager identity for the audit trail
4. Remove the entry from the live queue with a respectful exit animation
5. Archive the entry in a **Declined Log** accessible from the module header

---

## 🧩 COMPONENT 1: Decline Button on Waitlist Card

### Trigger Location
On each `WaitlistCard`, alongside the existing `Seat Now` and `Notify` buttons, add a **Decline** button:

```
[ Seat Now (amber) ]  [ Notify (teal outline) ]  [ Decline (muted red outline) ]  [ ⋯ ]
```

**Button Styling:**
```css
.btn-decline {
  border: 1.5px solid var(--basque-red-decline);
  color: var(--basque-red-decline);
  background: transparent;
  font-family: 'Cinzel', serif;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.btn-decline:hover {
  background: var(--basque-red-decline);
  color: var(--basque-white);
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(192, 64, 64, 0.25);
}
```

**Interaction:** Clicking Decline does NOT immediately remove the card. It triggers the **Decline Confirmation Drawer** (see Component 2).

---

## 🧩 COMPONENT 2: Decline Confirmation Drawer

### Behavior
A **bottom-anchored slide-up drawer** (not a modal, not a full overlay) that rises from the bottom of the waitlist panel with a smooth `translateY(100%) → translateY(0)` animation. It overlays the bottom 55% of the queue panel, leaving the queue visible above it with a soft dark scrim.

**Drawer Entry Animation:**
```css
@keyframes drawerSlideUp {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
/* Apply: animation: drawerSlideUp 320ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards */
```

**Scrim behind drawer:**
```css
.decline-scrim {
  background: rgba(44, 26, 14, 0.45);
  backdrop-filter: blur(2px);
}
```

---

### Drawer Header
```
┌─────────────────────────────────────────────────────────┐
│  ◆ DECLINE GUEST                               [×]      │
│  Arjun Mehta  ·  Party of 4  ·  Waited 28m             │
│  ─────────────────────────────────────────────          │
```

- Title "DECLINE GUEST" in Cinzel, `--basque-red-decline` color, 13px, letter-spaced
- Ornamental diamond `◆` in amber before title
- Guest summary line in Cormorant italic, muted — pulled from the entry being declined
- Thin amber `◆` divider line below header
- Close `×` button top-right (Cinzel, muted) dismisses the drawer without declining

---

### Drawer Body — 4 Sections

#### Section A: Decline Reason (Required)

Label: `"REASON FOR DECLINE"` — Cinzel, 10px, muted, uppercase, letter-spaced

**Reason chips — pill-style selectable options (single-select required):**

```
[ 🪑 Fully Booked ]     [ 🚫 No Suitable Table ]
[ 👥 Capacity Issue ]   [ 🕐 Timing Unavailable ]
[ 🏗️ Area Unavailable ] [ ⚠️ Operational Hold ]
[ 📋 Event Reserved ]   [ Other ]
```

**Chip Styling (unselected):**
```css
.reason-chip {
  border: 1.5px solid var(--basque-border);
  background: var(--basque-white);
  color: var(--basque-text-muted);
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 400;
  padding: 8px 14px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

**Chip Styling (selected — amber active state):**
```css
.reason-chip.selected {
  border-color: var(--basque-amber);
  background: rgba(200, 133, 42, 0.10);
  color: var(--basque-amber);
  font-weight: 500;
  box-shadow: 0 2px 12px rgba(200, 133, 42, 0.20);
  transform: translateY(-1px);
}
```

**"Other" chip selected** → reveals an animated text input below:
```css
/* Textarea animates in with height: 0 → 72px + opacity 0 → 1 */
.custom-reason-input {
  background: var(--basque-cream);
  border: 1px solid var(--basque-border);
  border-radius: 8px;
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  color: var(--basque-text-dark);
  padding: 10px 14px;
  resize: none;
  placeholder-color: var(--basque-text-muted);
}
```

---

#### Section B: Alternative Offer (Optional)

Label: `"OFFER AN ALTERNATIVE"` — Cinzel, 10px, muted, uppercase

A subtle toggle switch (amber when on, grey when off):
```
  Suggest alternative to guest    [●  OFF]
```

When toggled **ON**, the following options slide down (height animation, 300ms):

**Sub-option 1 — Callback Time:**
```
  📞 Suggest a callback time:
  [ Time input — e.g., "7:30 PM" ]  [ Date — Today / Tomorrow / Custom ]
```

**Sub-option 2 — Alternative Visit:**
```
  📅 Recommend a different date/time:
  [ Quick chips: Tomorrow Evening | This Weekend | Next Week ]
```

**Sub-option 3 — Custom Message (optional):**
```
  ✏️ Personal note (sent with decline)
  [ Short textarea — 120 chars max ]
  Counter: "0 / 120"
```

All inputs styled in Basque cream palette with amber focus rings:
```css
input:focus, textarea:focus {
  outline: none;
  border-color: var(--basque-amber);
  box-shadow: 0 0 0 3px rgba(200, 133, 42, 0.15);
}
```

---

#### Section C: Notification Method

Label: `"NOTIFY GUEST VIA"` — Cinzel, 10px, muted, uppercase

Three icon-pill toggles (multi-select allowed):
```
  [ 💬 WhatsApp ]   [ 📱 SMS ]   [ 📞 Call Reminder ]
```

Default: WhatsApp selected (pre-ticked, amber).

**Note below:** `"Notification will be sent manually until WABA integration is live."` — italic, 11px, muted Jost.

---

#### Section D: Confirm Action Row

```
┌──────────────────────────────────────────────────────┐
│  [ Cancel (text link) ]    [ CONFIRM DECLINE (btn) ] │
└──────────────────────────────────────────────────────┘
```

**"CONFIRM DECLINE" button:**
```css
.btn-confirm-decline {
  background: var(--basque-red-decline);
  color: var(--basque-white);
  font-family: 'Cinzel', serif;
  font-size: 12px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  padding: 12px 28px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: 0 4px 16px rgba(192, 64, 64, 0.30);
}

.btn-confirm-decline:hover {
  background: #A83232;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(192, 64, 64, 0.40);
}

.btn-confirm-decline:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}
```

> Button is **disabled** until a Decline Reason is selected. It activates with a smooth opacity transition when a reason chip is chosen.

**"Cancel" link:** Cinzel, 11px, `--basque-text-muted` color, no border, hover → amber color.

---

## 🧩 COMPONENT 3: Decline Exit Animation (Card Removal)

When "CONFIRM DECLINE" is clicked, a 3-phase animation sequence plays:

### Phase 1 — Drawer closes (300ms)
Drawer slides back down `translateY(0) → translateY(100%)` with fade out. Scrim lifts.

### Phase 2 — Card flash (200ms)
The declined waitlist card briefly flashes with a red border glow:
```css
@keyframes declineFlash {
  0%   { box-shadow: 0 0 0 0 rgba(192, 64, 64, 0); border-color: var(--basque-border); }
  40%  { box-shadow: 0 0 0 6px rgba(192, 64, 64, 0.30); border-color: var(--basque-red-decline); }
  100% { box-shadow: 0 0 0 0 rgba(192, 64, 64, 0); border-color: var(--basque-red-decline); }
}
```

### Phase 3 — Card exit (400ms)
Card collapses out of the list with a smooth height + opacity animation:
```css
@keyframes cardDeclineExit {
  0%   { opacity: 1; transform: translateX(0); max-height: 120px; margin-bottom: 12px; }
  30%  { opacity: 0.6; transform: translateX(12px); }
  100% { opacity: 0; transform: translateX(40px); max-height: 0; margin-bottom: 0; padding: 0; }
}
```
> The card slides right and fades out — as if it's being "dismissed". The remaining cards below close the gap with a smooth `gap` transition.

### Phase 4 — Toast notification (immediately after exit)
A toast appears in the top-right stack:
```
  ✕  Declined — Arjun Mehta (Party of 4)
     Reason: Fully Booked · Alt. suggested: Tomorrow Evening
```
- Left border: `--basque-red-decline`
- Icon: `✕` in red
- Title in Jost medium, dark brown
- Subtitle in Jost light, muted
- Auto-dismisses in 6 seconds with progress bar

---

## 🧩 COMPONENT 4: Declined Log Panel

### Access Point
In the module header, next to "X Parties Waiting", add a secondary label:
```
  [ X Parties Waiting ]    [ View Declined (N) ↗ ]
```
"View Declined" is a Cinzel, 11px, muted-amber link with an arrow. Clicking it opens the **Declined Log Side Panel** (right-to-left slide-in, same style as Add Walk-In drawer).

---

### Declined Log Panel Layout

**Panel header:**
```
  ◆ DECLINED LOG                    [×]
  Tonight's declines  ·  8 entries
  ──────────────────────────────────
  [ Filters: All | Fully Booked | No Table | Timing | Other ]
```

**Filter chips:** Cinzel, 10px, same pill style as reason chips but smaller. Selecting a filter smoothly fades/hides non-matching entries.

**Each log entry (compact card):**
```
┌────────────────────────────────────────────────────────┐
│  Arjun Mehta          Party of 4     8:42 PM           │
│  ● Fully Booked       28m waited     WALK-IN            │
│  Alt: Tomorrow Evening · WhatsApp suggested            │
│  ─────────────────────────────────────────────────     │
│  Declined by: Rahul (Floor Mgr)                        │
└────────────────────────────────────────────────────────┘
```

- Guest name in Cormorant semibold
- Reason pill in soft red (background: `--basque-red-soft`, text: `--basque-red-decline`)
- Source badge (WALK-IN / PHONE etc.) in matching source color, 10px Cinzel
- Alternative offered shown in muted italic
- "Declined by" in 10px muted Jost at bottom — manager name + role
- Card border-left: 3px `--basque-red-decline` stripe

**Panel footer:**
```
  [ Export Log (CSV) ]         [ Clear Tonight's Log ]
```
Both as small Cinzel text links, amber color on hover.

---

### Mock Declined Log Data (seed 5–6 entries):
```javascript
const mockDeclinedLog = [
  {
    id: 'd1',
    guest_name: 'Kapoor Party',
    party_size: 8,
    source: 'PHONE',
    declined_at: /* 47 min ago */,
    wait_duration: 0,       // declined before being seated
    reason: 'FULLY_BOOKED',
    custom_note: '',
    alternative_offered: 'This Weekend',
    notification_method: ['WHATSAPP'],
    declined_by: { name: 'Rahul S.', role: 'Floor Manager' }
  },
  {
    id: 'd2',
    guest_name: 'Neha Rawat',
    party_size: 2,
    source: 'WALK_IN',
    declined_at: /* 1hr 12min ago */,
    wait_duration: 22,
    reason: 'AREA_UNAVAILABLE',
    custom_note: 'Terrace closed due to weather',
    alternative_offered: 'Tomorrow Evening',
    notification_method: ['WHATSAPP', 'SMS'],
    declined_by: { name: 'Priya K.', role: 'Restaurant Manager' }
  },
  // ... 3-4 more varied entries
];
```

---

## 🧩 COMPONENT 5: Real-Time Decline Simulations

Extend the existing `useWaitlistSimulator` hook with decline simulation behavior:

### Simulation 1 — Auto-decline after extreme wait
Every ~3 minutes (randomized 160–200s), if any mock entry has waited 45+ minutes, auto-trigger a simulated decline with reason "TIMING_UNAVAILABLE". Show the full 3-phase exit animation. Add to declined log.

### Simulation 2 — "No capacity" warning banner
When the queue depth crosses 8 entries, a **capacity warning strip** appears at the top of the queue panel:

```
┌─────────────────────────────────────────────────────────────────┐
│  ⚠  HIGH DEMAND  ·  Consider declining parties above 4 pax     │
│     All sections near capacity  ·  Est. next table: 25 min      │
└─────────────────────────────────────────────────────────────────┘
```

**Warning strip styling:**
```css
.capacity-warning {
  background: linear-gradient(90deg, rgba(200,133,42,0.12), rgba(200,133,42,0.06));
  border: 1px solid rgba(200, 133, 42, 0.30);
  border-left: 3px solid var(--basque-amber);
  border-radius: 8px;
  padding: 10px 16px;
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  color: var(--basque-text-dark);
  animation: warningPulse 3s ease-in-out infinite;
}

@keyframes warningPulse {
  0%, 100% { border-left-color: var(--basque-amber); }
  50%       { border-left-color: var(--basque-amber-light); }
}
```

### Simulation 3 — Large party auto-suggest decline
When a new walk-in is simulated with `party_size >= 7`, after 8 seconds show a **soft suggestion toast**:

```
  ℹ  Large party detected (7+ pax)
     No tables currently match. Consider declining with alternative.
     [ Decline Arjun K. ↗ ]
```
- Toast border-left: `--basque-amber`
- The "Decline" link inside the toast directly opens the Decline Drawer for that entry

---

## 🧩 COMPONENT 6: Decline Reason Analytics Mini-Widget

Add a collapsible mini-widget at the bottom of the **right panel** (beneath the Smart Matcher), visible only when there are 3+ declined entries:

**Widget header:** `"TONIGHT'S DECLINE REASONS"` — Cinzel, 10px, muted, collapsible with `▾` chevron

**Content:** A minimal horizontal bar chart showing decline reason frequency:
```
  Fully Booked       ████████████  5
  No Suitable Table  ████          2
  Area Unavailable   ██            1
  Timing             █             1
```

Bars use `--basque-red-decline` at 60% opacity, render with a `scaleX(0 → 1)` entrance animation (left-origin, staggered 80ms per bar).

Labels in Jost 11px muted. Count numbers in Cormorant bold, amber.

This widget gives the floor manager instant operational awareness of *why* guests are being turned away — supporting decisions like opening the terrace or calling extra staff.

---

## ⚙️ TECHNICAL ADDITIONS

### New State Shape (extend existing)

```typescript
interface DeclineState {
  isDrawerOpen: boolean;
  targetEntryId: string | null;
  selectedReason: DeclineReason | null;
  customReason: string;
  alternativeOffer: {
    enabled: boolean;
    callbackTime: string;
    suggestedDate: string;
    personalNote: string;
  };
  notificationMethods: ('WHATSAPP' | 'SMS' | 'CALL')[];
  isDeclinedLogOpen: boolean;
  declinedLog: DeclinedEntry[];
}

type DeclineReason =
  | 'FULLY_BOOKED'
  | 'NO_SUITABLE_TABLE'
  | 'CAPACITY_ISSUE'
  | 'TIMING_UNAVAILABLE'
  | 'AREA_UNAVAILABLE'
  | 'OPERATIONAL_HOLD'
  | 'EVENT_RESERVED'
  | 'OTHER';
```

### New Files to Add

```
WaitlistModule/
├── components/
│   ├── DeclineDrawer.jsx           ← Bottom slide-up decline confirmation drawer
│   ├── DeclineReasonChips.jsx      ← Selectable reason pill chips
│   ├── AlternativeOfferToggle.jsx  ← Optional alternative section
│   ├── DeclinedLogPanel.jsx        ← Right-slide-in declined log panel
│   ├── DeclinedLogCard.jsx         ← Individual log entry card
│   ├── CapacityWarningBanner.jsx   ← High demand amber warning strip
│   └── DeclineAnalyticsWidget.jsx  ← Mini bar chart for decline reasons
├── hooks/
│   └── useDeclineFlow.js           ← Decline state machine + animation sequencer
└── data/
    └── mockDeclinedLog.js          ← Seeded declined history data
```

### Animation Sequencer (inside `useDeclineFlow.js`)

```javascript
const executeDecline = async (entryId, declineData) => {
  // Step 1: Close drawer (300ms)
  setDrawerOpen(false);
  await delay(300);

  // Step 2: Flash card red (200ms)
  setCardFlashing(entryId);
  await delay(200);

  // Step 3: Trigger card exit animation (400ms)
  setCardExiting(entryId);
  await delay(400);

  // Step 4: Remove from queue state
  removeFromQueue(entryId);

  // Step 5: Add to declined log
  addToDeclinedLog({ ...entry, ...declineData, declined_at: new Date() });

  // Step 6: Fire toast notification
  addToast({ type: 'DECLINE', entry, reason: declineData.reason });

  // Step 7: Update decline analytics
  updateDeclineStats(declineData.reason);
};
```

---

## ✅ ACCEPTANCE CRITERIA (Decline Feature)

- [ ] Decline button visible on every waitlist card, styled with red outline
- [ ] Clicking Decline opens the bottom drawer with correct guest info pre-populated
- [ ] Drawer requires a reason chip selection before "Confirm Decline" activates
- [ ] "Other" reason chip reveals an animated custom text input
- [ ] Alternative offer toggle expands the sub-section with smooth height animation
- [ ] "CONFIRM DECLINE" triggers the full 3-phase animation sequence (drawer close → card flash → card exit)
- [ ] Declined entry appears immediately in the Declined Log
- [ ] "View Declined (N)" counter in header updates live
- [ ] Declined Log panel slides in from right, shows all entries with correct data
- [ ] Declined Log entries are filterable by reason with smooth fade transitions
- [ ] Capacity warning banner appears when queue depth exceeds 8 entries
- [ ] Decline analytics mini-widget appears once 3+ declines exist, with animated bars
- [ ] Large-party toast suggestion fires for walk-ins of 7+ pax with direct decline link
- [ ] Toast notification appears after every decline with correct guest name + reason
- [ ] Cancel / close dismiss the drawer without any state change
- [ ] VIP guest decline: an extra confirmation step appears — "This is a VIP guest. Confirm decline?" — in amber warning, requiring a second click

---

## 🚫 ANTI-PATTERNS — SAME AS PARENT MODULE

- ❌ Red alert boxes / error-style UI for decline (use the refined bottom drawer — never a browser `alert()` or jarring modal)
- ❌ Immediate deletion on click (always show the confirmation drawer first)
- ❌ Generic red (#FF0000) — use only `--basque-red-decline: #C04040` (muted terracotta-red)
- ❌ Aggressive shake animations on decline — this is a luxury venue, not a game UI
- ❌ Loss of queue context during decline — drawer overlays queue, never replaces it
- ❌ Cold blue confirmation dialogs — every confirmation surface must feel warm, heritage, Basque

---

## 🔗 REFERENCE

- Parent module prompt: `BASQUE_MODULE3_PROMPT.md` — all design tokens, layout, and architecture apply
- Live website: https://basquedehradun.com/ — inherit color warmth, Cinzel typographic authority, and refined editorial spacing
- PRD Section 6.2: *"Decline button: Removes from waitlist. Optional reason (e.g., 'Left premises', 'No suitable table'). Logged for analytics."*
- PRD Section 7.2 Declined Stage: *"Manager declined with reason → Send decline message → Suggest alternative → Archive"*

---

*Deliver the complete set of new React components and hook additions that integrate seamlessly into the existing `WaitlistModule` built from the parent prompt. The decline experience must feel like a considered, empathetic operational gesture — not a cold data-deletion action — consistent with Basque's identity as a heritage luxury venue.*
