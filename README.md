# Maria & Faizan – Wedding Invitation

Node 22.19.0 (`nvm use`).  `npm install` → `npm run dev` → http://localhost:3000

## Where to edit
| What | File |
|---|---|
| WhatsApp number, wedding date (countdown), music volume, share message | top of `public/invitation/script.js` (CONFIG) |
| Names, wording, date/time/venue text, map link | `public/invitation/index.html` |
| Colours, fonts, spacing, animations | `public/invitation/style.css` |
| Music | replace `public/invitation/music.mp3` (keep the same name) |
| Page title / link preview | `app/layout.tsx` |

## Deploy
Push to GitHub, import in Vercel (Next.js is auto-detected).
