# Coffee Wheel

A tasting practice app for passionate home baristas. Spin the SCAA flavor wheel, drill into notes at your own pace, and save tastings (persisted on device).

Built with [Ignite](https://github.com/infinitered/ignite) (React Native + Expo).

## Getting started

```bash
npm install --legacy-peer-deps
npm run ios      # or npm run android
```

For a dev client build on device/simulator:

```bash
npm run build:ios:sim
npm run build:android:sim
```

## Development

| Command              | Description                    |
| -------------------- | ------------------------------ |
| `npm run start`      | Start Expo dev server          |
| `npm run compile`    | TypeScript check               |
| `npm test`           | Jest unit tests                |
| `npm run lint:check` | ESLint                         |
| `npm run translate`  | Sync i18n locales from `en.ts` |

## Project structure

- `app/screens/WheelScreen/` — main wheel UI, gestures, animations
- `app/features/tasting/` — tasting save/list store (MMKV)
- `app/data/flavorWheel.ts` — SCAA flavor wheel data
- `app/theme/` — colors, spacing, typography

## Not yet customized

App icon and splash screen still use Ignite defaults — update `assets/` and `app.config.ts` when ready.

## Tests

```bash
npm test
npm run test:maestro   # end-to-end flows (requires Maestro setup)
```
