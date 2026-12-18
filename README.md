# LuxÉ Box — Luxury Gift Shopping Application

## Project Information

- Student: Khamitbek Azhara
- University: Almaty Management University
- Major: Software Engineering
- Project: React Native Final Exam
- Platforms: Android and iOS

## Project Overview

LuxÉ Box is a mobile shopping application for exploring,
selecting, and ordering curated luxury gift boxes.

The application combines an elegant user interface with
product discovery, shopping cart management, favorites,
demo checkout, order tracking, and local data persistence.

## Main Features

- Luxury gift box catalog with product images
- Product search and category filtering
- Product details and descriptions
- Favorites management
- Shopping cart management
- Product quantity adjustment
- Checkout form with input validation
- Demo payment method selection
- Order confirmation and receipt
- Order history
- Simulated order tracking
- Demo registration and sign-in
- User profile
- Currency conversion through an external API
- Persistent local storage
- Loading, error, and empty states
- Animations and haptic feedback

## Technologies

- React Native
- Expo SDK 58
- JavaScript
- React Navigation
- Context API
- useReducer
- AsyncStorage
- Expo Haptics
- Expo Vector Icons
- REST API
- Jest
- Jest Expo
- React Native Testing Library
- Git and GitHub
- EAS Build

## React Native Concepts

The application demonstrates:

- Functional components
- Reusable components and props
- useState
- useEffect
- useContext
- useReducer
- useMemo
- useCallback
- Custom hooks
- FlatList
- ScrollView
- TextInput
- Pressable
- StyleSheet
- Animated API
- Stack and tab navigation
- Navigation parameters
- Conditional rendering
- Form validation
- Asynchronous API requests
- Local data persistence

## Project Structure

    luxe-box/
    ├── App.js
    ├── app.json
    ├── eas.json
    ├── package.json
    ├── assets/
    │   └── images/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── data/
    │   ├── hooks/
    │   ├── navigation/
    │   ├── screens/
    │   ├── services/
    │   ├── theme/
    │   └── utils/
    ├── __tests__/
    │   ├── PrimaryButton.test.js
    │   └── validation.test.mjs
    └── README.md

## Application Screens

1. Home
2. Explore
3. Product Details
4. Favorites
5. Shopping Bag
6. Order History
7. Order Tracking
8. Order Receipt
9. Profile
10. Sign In
11. Registration

## State Management

Context API and useReducer provide centralized state
management for shopping cart items, favorites, orders,
and user profile information.

AsyncStorage preserves application data between sessions.

## API Integration

The application integrates an external exchange rate API:

https://open.er-api.com/v6/latest/KZT

The API provides currency conversion from KZT to USD.

API requests include loading states, error handling,
and retry functionality.

Product information is stored locally.

## UI/UX Design

The visual identity follows a luxury and elegant style.

Color palette:

- Background: #F8F4ED
- Gold: #C4A46B
- Brown: #50372B
- White: #FFFFFF
- Text: #1C1917

The interface includes reusable components, product images,
consistent spacing, accessible buttons, navigation,
and visual feedback.

Product images were AI-generated for demonstration purposes.

## Installation

Clone the repository:

    git clone https://github.com/Cherry07683/luxe-box.git

Open the project:

    cd luxe-box

Install dependencies:

    npm install

Start Expo:

    npx expo start

Scan the QR code using Expo Go on a compatible device.

## Automated Testing

### Validation Tests

Testing command:

    node --test __tests__/validation.test.mjs

Results:

| Test | Result |
| --- | --- |
| Valid customer information | PASSED |
| Empty customer name | PASSED |
| Invalid phone number | PASSED |
| Empty delivery address | PASSED |
| Formatted phone number | PASSED |

Validation tests: 5/5 passed.

### Component and Interaction Tests

Testing frameworks:

- Jest
- Jest Expo
- React Native Testing Library

Testing command:

    npx jest __tests__/PrimaryButton.test.js --runInBand

Results:

| Test | Result |
| --- | --- |
| Correct button title rendering | PASSED |
| Button press interaction | PASSED |
| Disabled button behavior | PASSED |

Test Suites: 1 passed, 1 total.
Component and interaction tests: 3/3 passed.

### Total Automated Testing Results

- Validation tests: 5/5 passed
- Component rendering tests: 1/1 passed
- Button interaction tests: 2/2 passed
- Total: 8/8 passed across both test commands

### Manual Testing

The following functionality was manually verified:

- Application navigation
- Product catalog
- Product search
- Category filtering
- Product details
- Favorites management
- Shopping cart
- Quantity adjustment
- Checkout validation
- Demo order placement
- Order receipt
- Order tracking
- User profile
- Local data persistence after application restart

### Environment Validation

Expo Doctor previously completed 20/20 checks successfully.

A new environment check is required after the installation
of additional testing dependencies.

## Production Bundles

Android production bundle:

    npx expo export --platform android

Status: Successfully exported.

iOS production bundle:

    npx expo export --platform ios

Status: Successfully exported.

These exports are production JavaScript bundles,
not standalone installation packages.

## Android APK Build

EAS Build is configured for internal Android distribution.

Build command:

    npx eas-cli@latest build --platform android --profile preview

Android application ID:

    com.cherry_0202.luxebox

Android signing credentials were successfully generated.

Build status: Successfully completed.

Build logs:

https://expo.dev/accounts/cherry_0202/projects/luxe-box/builds/67589f42-35ec-4cb2-9609-de3e6c3ec8bb

The standalone Android APK was successfully built with EAS Build.

## Current Limitations

- Payments are simulated and do not charge real money.
- Authentication is a local demonstration.
- Order tracking is simulated.
- Receipts are non-fiscal demonstration receipts.
- Product data is stored locally.
- No production backend is connected.
- Standalone iOS IPA build is not completed.
- Web deployment is not configured.
- Automated UI testing currently covers PrimaryButton.
- Additional testing dependencies have reported moderate
  security vulnerabilities that require further review.

## Future Improvements

- Production backend and database
- Secure user authentication
- Real payment gateway integration
- Real-time delivery tracking
- Push notifications
- Product image optimization
- Additional component and integration tests
- Dependency security review
- App Store and Google Play distribution

## Repository

https://github.com/Cherry07683/luxe-box

## Conclusion

LuxÉ Box demonstrates a functional cross-platform mobile
shopping MVP using React Native and Expo.

The project includes reusable components, navigation,
state management, API integration, persistent storage,
form validation, automated testing, and production bundles.

The application is designed to provide an elegant and
user-friendly luxury gift shopping experience.
