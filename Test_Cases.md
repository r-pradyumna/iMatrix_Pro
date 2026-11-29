# Test Cases — Multi-Farm (v1.5.7)

Automated: `npm test` (config checks) and `npm run test:e2e` (real browser; needs `npx playwright install chromium` and `MASTER_KEY=<key>`).

## Manual checks
1. **Master button** — Header shows 🔑 next to Setup. (Hidden if `master` is null in `farm-config.js`.)
2. **Wrong key** — Enter a wrong key: "That key is not correct." Three misses trigger a timed lockout.
3. **Unlock** — Correct key: the Farms manager opens; the header button becomes 🌾 Farms.
4. **Add farm** — Type a name, Add farm. The app reloads into the new, empty farm.
5. **Isolation** — Log data in farm 2. Open farm 1: farm 2's data is not there, and vice versa.
6. **Switch** — Farms, Open on another farm; the app reloads into it.
7. **Rename** — Edit the name field in the manager; it persists after reload.
8. **Remove** — Remove, then Confirm: farm and all its data are deleted. The last farm cannot be removed.
9. **Offline** — Go offline, switch farms: each farm's data still loads.
10. **Lock** — "Lock master access" hides 🌾 Farms and shows 🔑 again.
