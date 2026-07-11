# TravelGenie AI 🌍✈️

> A premium Travel Planner web application integrated with your **IBM watsonx Orchestrate** Travel Planner Agent.  
> Pure HTML · CSS · Vanilla JavaScript · No backend required.

---

## 📁 File Structure

```
├── index.html    — Full single-page application markup
├── style.css     — Glassmorphism UI · Dark/Light mode · Responsive
├── script.js     — All interactivity · localStorage · Quick Prompts
└── README.md     — This file
```

---

## 🚀 Quick Start

1. **Download** all four files into a single folder.
2. **Open `index.html`** in any modern browser (Chrome, Edge, Firefox, Safari).
3. The IBM watsonx Orchestrate widget is **already integrated** — no extra steps needed.
4. Done — no build step, no Node.js, no server needed.

For local development, a static file server avoids CORS edge-cases:

```bash
# Python (built into most systems)
python -m http.server 8080

# VS Code — right-click index.html → Open with Live Server
```

---

## 🤖 IBM watsonx Orchestrate — Integration Status

> ✅ **Your real agent is already wired in.** No changes required.

The following credentials from your WxO deployment are live in [`index.html`](index.html):

| Property | Value |
|----------|-------|
| **Host URL** | `https://us-south.watson-orchestrate.cloud.ibm.com` |
| **Orchestration ID** | `1b8e29a7fdb24447afec6508b9cc5d8d_6261f9eb-8ddc-4d1c-bfc9-1a4216f53e83` |
| **Agent ID** | `fdca923b-9fcf-481b-bec6-a0fa38b58279` |
| **Agent Environment ID** | `2ddf6e43-c041-4d3b-a404-d00fe6dbbf02` |
| **Platform** | `ibmcloud` · Region `us-south` |
| **Widget Loader** | `wxoLoader.js` (loaded dynamically from host URL) |
| **Mount Point** | `<div id="root">` inside the AI Chat section |

### How the integration works

```
index.html loads
  └─► window.wxOConfiguration is set (your credentials)
  └─► wxoLoader.js is fetched from IBM's server
  └─► wxoLoader.init() mounts the chat widget into <div id="root">
  └─► window.wxoChatInstance is stored globally
  └─► Quick Prompt buttons call wxoChatInstance.send(prompt)
  └─► MutationObserver hides the placeholder overlay automatically
```

### Quick Prompts — programmatic messaging

When a Quick Prompt button is clicked, [`script.js`](script.js) tries the following in order:

| Priority | Method | Description |
|----------|--------|-------------|
| 1 | `window.wxoChatInstance.send(prompt)` | Instance returned by `wxoLoader.init()` |
| 2 | `window.wxoLoader.sendMessage(prompt)` | Direct loader-level API |
| 3 | `iframe.contentWindow.postMessage(…)` | iframe bridge fallback |
| 4 | `navigator.clipboard.writeText(prompt)` | Graceful UX fallback (copy to clipboard) |

---

## 💬 AI Chat Section

- The widget is embedded inside the **AI Chat** page (sidebar → 🤖 AI Chat).
- A branded header bar sits above the widget matching the site design.
- 8 Quick Prompt buttons are displayed beside the widget:

| Prompt |
|--------|
| 🗾 Plan a 5-day trip to Japan |
| 🏝️ Budget trip to Bali under $1500 |
| 💑 Best honeymoon destinations 2025 |
| 👨‍👩‍👧‍👦 Family vacation in Switzerland |
| 💎 Luxury Dubai itinerary |
| 🌄 Best weekend getaway from London |
| 🎒 Complete packing checklist for Europe |
| ✈️ Cheapest destinations to fly to in 2025 |

> These prompts can be edited in the `QUICK_PROMPTS` array at the top of [`script.js`](script.js).

---

## 🎨 Customisation

### Colours & Theme

All design tokens are CSS custom properties at the top of [`style.css`](style.css):

```css
:root {
  --grad-primary:  linear-gradient(135deg, #6c3de8 0%, #3b82f6 100%);
  --accent:        #7c5cd8;
  --accent-blue:   #3b82f6;
  /* Change any value here to re-skin the whole app instantly */
}
```

Dark mode is the default. Users can switch to Light Mode via the sidebar toggle or **Settings**.

### Destination Cards

Edit the `DESTINATIONS` array at the top of [`script.js`](script.js) to add, remove, or modify destination cards.

```js
const DESTINATIONS = [
  { id: 1, name: 'Tokyo', country: 'Japan', emoji: '🗾', price: '$2,400', rating: '4.9', tag: 'Culture' },
  // add more here…
];
```

### Quick Prompts

Edit the `QUICK_PROMPTS` array in [`script.js`](script.js):

```js
const QUICK_PROMPTS = [
  { icon: '🗾', text: 'Plan a 5-day trip to Japan' },
  { icon: '🏝️', text: 'Budget trip to Bali under $1500' },
  // add your own…
];
```

### Currency

Default currency is `USD`. Users can change it in **Settings → Currency**.  
To change the default, update `state.settings.currency` in [`script.js`](script.js).

---

## 🌐 Deployment

The app is a **static site** — deploy anywhere, no build step required:

| Platform | Steps |
|----------|-------|
| **GitHub Pages** | Push to repo → Settings → Pages → Deploy from branch |
| **Netlify** | Drag-and-drop the folder at [netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | Run `vercel --prod` inside the folder |
| **IBM Cloud Object Storage** | Upload all 4 files, enable static website hosting |
| **IBM Cloud Code Engine** | Serve as a static site container |
| **Any web server** | Copy files to the public root (e.g. `/var/www/html`) |

> **CORS note:** The `wxoLoader.js` is fetched from IBM's server. If you host on a custom domain, ensure your browser allows cross-origin requests to `https://us-south.watson-orchestrate.cloud.ibm.com`. No special CORS config is needed on your hosting side.

---

## 🔒 Privacy & Data

- **All trip data is stored in the browser's `localStorage`** — nothing is sent to any server by this frontend.
- The IBM watsonx Orchestrate widget handles all AI communication **directly with IBM's infrastructure** using your deployment credentials.
- Clearing browser data or clicking **Settings → Clear All Data** removes all locally stored trips and preferences.
- No analytics, no tracking, no third-party scripts beyond the IBM watsonx Orchestrate widget loader.

---

## 🗂️ Features Summary

| Feature | Details |
|---------|---------|
| **Landing Page** | Hero banner, animated particles, search bar, stats |
| **Popular Destinations** | 12 destination cards with save/unsave |
| **Trending Destinations** | Horizontal scroll strip, click-to-chat |
| **Travel Tips** | 6 curated tip cards |
| **Trip Dashboard** | Create, view & delete trips; 4 stat counters |
| **Saved Trips** | Favourited destinations via localStorage |
| **AI Chat** | watsonx Orchestrate widget + 8 Quick Prompts |
| **Budget Planner** | Breakdown calc + SVG pie chart + saving tips |
| **Weather** | Placeholder forecast UI (live API-ready) |
| **Settings** | Theme, currency, distance units, data management |
| **Sidebar Nav** | 8-section navigation, theme toggle |
| **Mobile Nav** | Hamburger topbar for screens < 960px |
| **Glassmorphism UI** | Purple-blue gradients, backdrop-filter blur |
| **Dark / Light Mode** | One-click toggle, persisted to localStorage |
| **Animations** | Float, fadeInUp, pulse, toast slide-in/out |
| **Toast Notifications** | 4 types: success, error, warning, info |
| **Confirm Modal** | For destructive actions (delete trip, clear data) |
| **Accessibility** | Semantic HTML5, ARIA labels, keyboard nav, focus-visible |
| **Responsive** | Fluid grid, 3 breakpoints (1200 / 960 / 640px) |

---

## 📝 Connecting a Live Weather API

The Weather section currently uses placeholder data. To connect a real API, open [`script.js`](script.js) and replace the lookup inside `showWeather()`:

```js
// Example: OpenWeatherMap free tier (https://openweathermap.org/api)
const API_KEY = 'YOUR_OPENWEATHERMAP_KEY';
const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
const res  = await fetch(url);
const data = await res.json();
// Map data.list[0…6] into the weather card template
```

---

## 🛠️ Troubleshooting

| Issue | Fix |
|-------|-----|
| Widget doesn't appear | Check browser console for CORS or network errors loading `wxoLoader.js` |
| Quick Prompts don't send | Open DevTools → Console — check if `window.wxoChatInstance` is defined after the widget loads |
| Widget appears outside `#root` | Verify `rootElementID: "root"` in `window.wxOConfiguration` in `index.html` |
| Placeholder overlay stays visible | The `MutationObserver` in `script.js` auto-hides it once `#root` has children; check that the widget mounted |
| Blank page | Ensure all 4 files (`index.html`, `style.css`, `script.js`, `README.md`) are in the **same folder** |
| Saved trips lost | `localStorage` was cleared — this is expected behaviour; trips are browser-local only |

---

## 🤝 Support

This is a **frontend-only** application. For widget-level issues:

- [IBM watsonx Orchestrate Documentation](https://www.ibm.com/docs/en/watsonx/watson-orchestrate)
- [wxoLoader Embedded Chat Guide](https://www.ibm.com/docs/en/watsonx/watson-orchestrate) *(refer to Embedded Web Chat in your WxO instance)*

---

*Built with ❤️ · Powered by IBM watsonx Orchestrate · TravelGenie AI v1.0.0*
