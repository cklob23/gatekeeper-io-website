# Render settings for GatekeeperIO

Reuse the existing web service `gatekeeper-io`. Do not create a new service and do not deploy from this file.

## Service

| Setting | Value |
| --- | --- |
| Name | `gatekeeper-io` |
| Type | Web Service |
| Runtime | Node |
| Repository | https://github.com/cklob23/gatekeeper-io-website |
| Branch on the live service | `main` (leave it until you switch it yourself) |
| Option A source branch | `gatekeeperio-optionA` |
| Build command | `npm install; npm run build` |
| Start command | `npm run start` |
| HTTP port | `10000` (Render sets `PORT`) |

`next start` reads `PORT` and binds `0.0.0.0`. The start script also passes `--hostname 0.0.0.0` so the Render proxy can reach the process.

## Node version

`package.json` sets:

```json
"engines": {
  "node": ">=20.9.0 <23"
}
```

That matches Next.js 16 (Node 20.9+) and pins an upper bound so Render does not jump to a new major.

## Notes

- This is a marketing site. No database, disk, or extra env vars are required.
- Optional add-ons stay listed on the pricing cards. They are booked on Upwork, not billed hourly.
