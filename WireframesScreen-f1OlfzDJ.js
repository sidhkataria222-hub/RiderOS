import{G as e,v as t,w as n}from"./index-D01TDbPp.js";var r=n(),i=`┌──────────────────────────────────┐
│ RIDEROS        [हि] [☀] [● SOS]  │  <- 48px targets, SOS never overlaps
├──────────────────────────────────┤
│ Sample data                      │
│ Net profit after expenses        │
│ ₹1,240                           │  <- 44px tabular-nums
│ [██████ Riding ██|░░ Wait |··]   │  <- Shift bar (tap segment)
│ ₹177 per hour            7h 25m  │  <- 28px ₹/hr
│ [Riding 5h20] [Wait 1h25] [Brk]  │
│                                  │
│ [ + Add earning ]  [ End shift ] │  <- 56px thumb buttons
│ [ Riding mode (full screen) ]    │
│ Weekly goal: ₹7,100 / ₹9,500     │
│ [████████████░░░░░░░] ₹2,400 left│
├──────────────────────────────────┤
│ Home | Earn | Map | Comp | More  │
└──────────────────────────────────┘`,a=`┌──────────────────────────────────┐
│ [←] Add earning or expense       │
├──────────────────────────────────┤
│ [ Earning ]  [ Expense ]         │
│ Amount:  ₹250                    │  <- 44px live figure
│ [₹120] [₹250] [₹450] [₹800]      │  <- 3-tap preset chips
│ Platform: [✓Swiggy][Zomato][Zep] │
│ Voice: "Zomato 450, petrol 120"  │  <- confirm before save
│ ┌────────┬────────┬────────┐     │
│ │   1    │   2    │   3    │     │  <- 60px number pad keys
│ │   4    │   5    │   6    │     │
│ │   7    │   8    │   9    │     │
│ │ Clear  │   0    │   ⌫    │     │
│ └────────┴────────┴────────┘     │
│ [ Save earning · ₹250 ]          │  <- primary dark text on green
└──────────────────────────────────┘`,o=`┌──────────────────────────────────┐
│ Emergency SOS                    │
│ Demo: no real SMS/call sent      │
├──────────────────────────────────┤
│          ╭──────────╮            │
│         │ Hold SOS  │            │  <- rounded-full, 1.8s hold
│          ╰──────────╯            │     5s countdown + Cancel SOS
│                                  │
│ [ Call 112 now ]                 │  <- works without mobile data
│ Emergency contacts:              │
│ • Sunita Devi   [Delivered ✓]    │
│ • Ramesh Kumar  [Sending…]       │
│ • Arjun Patel   [Failed · Retry] │
│ [ Emergency card: OFF by default]│  <- blood group/allergies
└──────────────────────────────────┘`,s=[{label:`Today gross earnings`,value:`₹1,495`,note:`Swiggy ₹540 + Zomato ₹710 + Zepto ₹245`},{label:`Today expenses`,value:`₹255`,note:`Fuel ₹210 + Food ₹45`},{label:`Today net profit`,value:`₹1,240`,note:`₹1,495 − ₹255`},{label:`Hourly rate (active)`,value:`₹177/hr`,note:`5h 20m riding + 1h 25m waiting`},{label:`Weekly goal progress`,value:`₹7,100 / ₹9,500`,note:`₹2,400 left · Indian format example: ₹1,25,000`}];function c({lang:n}){return r.jsxs(`div`,{className:`flex flex-col gap-5`,children:[r.jsxs(`div`,{children:[r.jsxs(`h1`,{className:`t-28 font-extrabold text-[var(--color-text)] flex items-center gap-2`,children:[r.jsx(e,{className:`w-7 h-7 text-[var(--color-primary)] shrink-0`,"aria-hidden":`true`}),r.jsx(`span`,{children:n===`hi`?`स्क्रीन वायरफ़्रेम और सैंपल आंकड़े`:`Screen details & wireframes`})]}),r.jsx(`p`,{className:`t-16 text-[var(--color-text-secondary)] mt-1`,children:n===`hi`?`Home, Add earning और SOS के सरल खाके और सैंपल रुपये आंकड़े।`:`Low-fi layout wireframes and sample rupee figures for Home, Add earning, and SOS.`})]}),r.jsx(t,{padded:!1,className:`overflow-hidden divide-y divide-[var(--color-border)]`,children:s.map(e=>r.jsxs(`div`,{className:`px-4 py-3 flex flex-wrap items-center justify-between gap-2`,children:[r.jsxs(`div`,{children:[r.jsx(`p`,{className:`t-16 font-bold text-[var(--color-text)]`,children:e.label}),r.jsx(`p`,{className:`t-14 text-[var(--color-text-secondary)]`,children:e.note})]}),r.jsx(`span`,{className:`t-20 font-extrabold money text-[var(--color-primary)]`,children:e.value})]},e.label))}),[{title:`Home screen (360 px)`,art:i},{title:`Add earning or expense (360 px)`,art:a},{title:`SOS screen (360 px)`,art:o}].map(e=>r.jsxs(t,{className:`flex flex-col gap-2`,children:[r.jsx(`h2`,{className:`t-20 font-bold text-[var(--color-text)]`,children:e.title}),r.jsx(`pre`,{className:`overflow-x-auto p-3 rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-text)] text-[12px] sm:text-[13px] leading-snug font-mono m-0`,children:e.art})]},e.title))]})}export{c as WireframesScreen};