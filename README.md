# Run Tracker (Android)
Web UI in `www/index.html`, wrapped with Capacitor. GPS uses @capacitor-community/background-geolocation (Android foreground service + notification).
## Build the APK (no local Android SDK needed)
1. Create a GitHub repo, upload this folder's contents (keep `.github`), push to `main`.
2. Repo > Actions > "Build APK" > wait > download artifact `run-tracker-debug-apk` > install `app-debug.apk` (allow unknown sources).
## Build locally
Needs Node 24, JDK 21, Android Studio: `npm install && npx cap add android && python3 scripts/manifest.py && npx cap sync android && cd android && ./gradlew assembleDebug`
## Not configured
- Payments: no billing provider. Premium cannot be bought until Google Play Billing is connected.

## Notes
- Capacitor 9 CLI needs Node >=24 and the build needs JDK 21 (both set in the workflow).
- Notification permission (Android 13+) is requested when a run starts, before the location prompt.
- Pause stops GPS and the foreground notification; Resume restarts them.
- Not yet built or tested on a device. Please report the first build log if it fails.
