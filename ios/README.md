# Simple Fun Japanese — iOS

Native iOS WebKit wrapper for https://japan.simplefun.id/home.

## Features
- Persistent login/cookies using WKWebsiteDataStore.default()
- JavaScript and local web storage
- Inline audio/video playback
- Camera/microphone permission handling for simplefun.id
- Back/forward swipe gestures
- External links open outside the app
- iPhone and iPad support

## Build locally
1. Install Xcode and XcodeGen.
2. `cd ios`
3. `xcodegen generate`
4. Open `SimpleFunJapanese.xcodeproj`.
5. Select your Apple Development team and run on an iPhone.

Bundle identifier: `id.simplefun.japan`.

A distributable IPA requires an Apple Developer certificate and provisioning profile. The CI workflow also produces an unsigned IPA that can be signed later.
