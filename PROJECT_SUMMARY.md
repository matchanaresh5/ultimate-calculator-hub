# Ultimate Calculator Hub - Complete Android App

A comprehensive React Native calculator app with authentication, multiple calculation sections, and Play Store publishing instructions.

## App Features Included

### 1. 🔐 **Authentication System**
- **Signup/Popup Login**: Modal appears on app startup
- Email & password authentication
- Guest access option
- Persistent user session (stored in memory)

### 2. 📊 **Calculator Sections** (6 Major Categories)

#### A. **Basic Calculator** 🔢
- Standard arithmetic: +, -, ×, ÷
- Clear (C) function
- Equals (=) with automatic calculation

#### B. **BTech Scientific Calculator** 🔬
- Trigonometric functions: sin, cos, tan
- Logarithms: ln, log
- Square root: √
- Constants: π (pi), e (Euler's number)
- Degree/Radian mode toggle
- Scientific notation support

#### C. **Interest Calculator** 📈
- **Simple Interest**: I = P × R × T / 100
- **Compound Interest**: A = P × (1 + R/100)^T
- **SIP Investment**: Monthly investment returns calculator
- Interactive input fields with instant results

#### D. **Loan & EMI Calculator** 💸
- **EMI Calculation**: Standard loan EMI formula
- Total interest payable
- Total payment over loan tenure
- Input: Principal, Interest Rate, Loan Tenure (years)

#### E. **Land & Area Converter** 📐
- Convert between: sqft, sqm, sqyd, acres, hectares, bigha, guntha, kanal
- Interactive unit selection chips
- Shows all converted values simultaneously
- Perfect for real estate and agriculture

#### F. **Class 1-10 Math Formulas** 📚
- 8 core formulas covering Classes 3-10:
  1. Rectangle Area & Perimeter
  2. Circle Area & Circumference
  3. Triangle Area
  4. Pythagoras Theorem (Hypotenuse)
  5. Quadratic Equation Roots
  6. Percentage Calculator
  7. Speed/Distance/Time
  8. Arithmetic Progression (nth Term)
- Interactive input fields per formula
- Auto-calculation on input change
- Class-level badge on each formula card

### 3. 🔐 **Authentication Flow**
- Modal popup shows on app launch
- Login mode with email/password
- Signup mode with name, email, password
- "Continue as Guest" option
- User welcome message in header

### 4. 📱 **User Interface**
- Dark theme (1e293b / slate-800)
- Neon accent colors per section
- Smooth navigation tabs
- Responsive grid layout for home screen
- Result cards with highlighting
- Input validation and error handling

### 5. 🛠️ **Build & Deployment**
- **EAS Build**: Cloud-based APK generation
- **GitHub Actions**: CI/CD pipeline
- **Local Build**: Android Studio / gradlew
- **Play Store**: Publishing guide included
- **App Signing**: Keystore generation instructions

## File Structure

```
ultimate-calculator-hub/
├── package.json          # Dependencies & scripts
├── app.json             # Expo configuration
├── eas.json             # EAS build profiles
├── App.js               # Main React Native component (400+ lines)
├── BUILD_LOCAL.md       # Build & Play Store guide
└── .github/
    └── workflows/
        └── build-apk.yml # GitHub Actions CI/CD
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Expo CLI: `npm install -g expo-cli`
- Git installed

### Installation

```bash
# 1. Clone / extract the project
cd ultimate-calculator-hub

# 2. Install dependencies
npm install

# 3. Start development server
npx expo start
```

### Development

- Press **'a'** for Android emulator
- Press **'i'** for iOS simulator  
- Press **'w'** for web browser
- Auth modal appears automatically on first run

### Building APK

#### Option A: EAS (Recommended)
```bash
eas login
eas init
eas build --platform android --profile preview
```

#### Option B: GitHub Actions
1. Add `EXPO_TOKEN` secret to repo settings
2. Push to `main` branch
3. Check Actions tab for build progress

#### Option C: Local (Android Studio)
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
# Debug APK: android/app/build/outputs/apk/debug/app-debug.apk
./gradlew assembleRelease
# Release APK: android/app/build/outputs/apk/release/app-release.apk
```

### Publishing to Play Store

1. **Create Google Play Console account** ($25 one-time)
2. **Upload release**: AAB recommended, or APK
3. **Fill store listing**: Screenshots, description, privacy policy
4. **Set up app signing**: Google Play App Signing recommended
5. **Submit for review** (1-3 business days)

**Required Assets**:
- App icon: 512×512 px PNG
- Feature graphic: 1024×500 px
- Minimum 2 screenshots (minimum 320×320 px)
- Privacy policy URL

## Screens Included

1. **Auth Modal** - Login/Signup/Guest
2. **Home Screen** - Feature grid with all 6 sections
3. **Basic Calculator** - Standard arithmetic
4. **Scientific Calculator** - Trig, logs, √, π, e
5. **Interest Calculator** - SI, CI, SIP modes
6. **Loan Calculator** - EMI, total interest, total payment
7. **Land Converter** - Unit conversions with all values
8. **Math Formulas** - Class 1-10 with interactive solver

## Technologies Used

- **React Native** 0.74.1 with Expo 51
- **Expo Vector Icons** for all icons
- **Custom Calculator Logic**: Pure JavaScript math functions
- **Responsive Design**: Flexbox layout adapting to screen size
- **State Management**: React useState hooks
- **Authentication**: In-memory state (expandable to Firebase/Auth0)

## Customization

- **Change colors**: Modify the `styles` object in `App.js`
- **Add more formulas**: Extend the `mathFormulas` array
- **Add calculators**: Follow the pattern of existing sections
- **Connect to backend**: Replace auth state with Firebase/Auth0

## License

MIT License - free for personal and commercial use.

---

**Built with ❤️ using React Native, Expo, and Claude Agent SDK**

Generated on: 2026-12-03