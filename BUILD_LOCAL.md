# Local Android APK Build Instructions

## Option 1: EAS Build (Recommended - Easiest)

Expo Application Services (EAS) builds your APK in the cloud — no Android Studio needed.

1. **Create an Expo account** at https://expo.dev and create a project
2. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```
3. **Login to Expo:**
   ```bash
   eas login
   ```
4. **Initialize EAS project:**
   ```bash
   eas init
   ```
5. **Build the APK:**
   ```bash
   eas build --platform android --profile preview
   ```
6. Download the APK from the Expo dashboard at https://expo.dev

## Option 2: Local Build with Android Studio

1. **Install prerequisites:**
   - Node.js 18+
   - Android Studio with Android SDK
   - Java 17 JDK

2. **Set environment variables:**
   ```bash
   export ANDROID_HOME=$HOME/Android/Sdk
   export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
   ```

3. **Install dependencies:**
   ```bash
   npm install
   npx expo install expo-dev-client
   ```

4. **Prebuild Android:**
   ```bash
   npx expo prebuild --platform android
   ```

5. **Build debug APK:**
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   Output: `android/app/build/outputs/apk/debug/app-debug.apk`

6. **Build release APK (for Play Store):**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
   Output: `android/app/build/outputs/apk/release/app-release.apk`

## Option 3: GitHub Actions (CI/CD)

Push to `main` branch to auto-build APK via `.github/workflows/build-apk.yml`

Required GitHub Secrets:
- `EXPO_TOKEN` - Your Expo access token (from https://expo.dev/accounts/[username]/settings/access-tokens)

---

## Play Store Publishing Guide

### 1. Create Google Play Console Account
- Go to https://play.google.com/console
- One-time fee: $25 USD
- Complete developer registration

### 2. Prepare Release
- Create a new app in Play Console
- Upload your signed APK or AAB (Android App Bundle)
- Fill in app details: title, description, screenshots, privacy policy
- Set content rating, pricing, and distribution countries
- Submit for review (typically takes 1-3 days)

### 3. App Signing
- Use Google Play App Signing for secure key management
- EAS Build handles signing automatically
- For local builds, generate a keystore:
  ```bash
  keytool -genkeypair -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
  ```

### 4. Store Listing Requirements
- App icon (512x512 px PNG)
- Feature graphic (1024x500 px)
- At least 2 screenshots
- Privacy policy URL
- Content rating questionnaire

---

## Project Files Created

| File | Purpose |
|------|---------|
| `App.js` | Main app with all calculators & auth |
| `package.json` | Dependencies & scripts |
| `app.json` | Expo app configuration |
| `eas.json` | EAS build profiles |
| `.github/workflows/build-apk.yml` | CI/CD for APK builds |
| `BUILD_LOCAL.md` | This guide |
