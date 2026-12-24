# CALOFY mobile health setup

The web preview cannot access device health data. Use the Capacitor Android or iOS app for phone step syncing.

## Android

Deploy a privacy policy at a public HTTPS URL, then add its URL as `privacyPolicyUrl` in `android/healthfitness.config.json`. Android Health Connect requires a publicly reachable policy URL before it will grant access. The app requests read access to steps only.

## iPhone

Open `ios/App/App.xcodeproj` on macOS with Xcode, enable the HealthKit capability for the app target, and use the existing `App/App.entitlements` file. iOS apps must be signed and built on macOS.

## Build and sync

Set `VITE_API_URL` in the mobile build environment to the deployed backend URL. Then run `npm run mobile:sync --workspace=client` and build the native project on its platform toolchain. The app syncs today's step total when the Movement page is opened after health permission is granted.

Android Health Connect may source automatic phone step counts on supported Android 14 devices after the user grants step read access. Other phones can provide data through an installed health app or wearable. Availability depends on the device and its health data sources.
