# LuxÉ Box — Luxury Gift Shopping App

## Project Information

- Student: Khamitbek Azhara
- University: Almaty Management University
- Major: Software Engineering
- Project: React Native Final Exam
- Platforms: Android and iOS

## Project Overview

LuxÉ Box is a mobile shopping application designed for customers who want to purchase premium curated gift boxes.

The application combines an elegant interface with product discovery, shopping cart management, demo checkout, order tracking, and customer profiles.

## Main Features

- Product catalog with six gift boxes
- Product search and category filtering
- Product details with images and descriptions
- Favorites management
- Shopping cart with quantity controls
- Automatic price calculation
- Checkout form with input validation
- Demo payment method selection
- Order history
- Simulated order tracking
- Digital order receipts
- Demo registration and sign-in
- Persistent local data storage
- Currency conversion using an external API

## Technologies

- React Native
- Expo
- JavaScript
- React Navigation
- Context API
- useReducer
- AsyncStorage
- Expo Haptics
- Expo Vector Icons
- REST API
- Node.js Test Runner
- Git and GitHub

## React Native Concepts

The application demonstrates:

- Functional components
- Reusable components and props
- useState and useEffect
- useContext and useReducer
- useMemo and useCallback
- Custom hooks
- FlatList and ScrollView
- TextInput and form validation
- Stack and bottom tab navigation
- Navigation parameters
- Animated components
- Loading, error, and empty states

## Project Structure

    luxe-box/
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
    ├── App.js
    ├── app.json
    ├── package.json
    └── README.md

## Data Management

Context API and useReducer manage the global shopping state.

AsyncStorage provides local persistence for the shopping cart, favorites, customer profile, and order history.

Data persistence was manually verified after restarting the application.

## API Integration

The application retrieves exchange rates from:

https://open.er-api.com/v6/latest/KZT

The API service is separated from the user interface.

A custom hook manages loading, errors, and retry functionality.

## UI/UX Design

The interface uses a luxury-inspired visual identity with gold, brown, cream, and white colors.

The application includes reusable product cards, consistent buttons, product photography, icons, animations, and navigation.

Product images were generated using AI.

## Installation

Clone the repository:

    git clone https://github.com/Cherry07683/luxe-box.git

Open the project:

    cd luxe-box

Install dependencies:

    npm install

Start Expo:

    npx expo start

Scan the QR code using Expo Go on a compatible mobile device.

## Testing

Run validation tests:

    node --test __tests__/validation.test.mjs

Test results:

- Valid order: PASSED
- Empty name: PASSED
- Invalid phone: PASSED
- Empty address: PASSED
- Formatted phone: PASSED

Total: 5 passed, 0 failed.

Expo environment verification:

    npx expo-doctor

Result: 20/20 checks passed.

Manual testing included product search, favorites,
cart management, checkout validation, order creation,
navigation, and local data persistence.

## Production Export

Android:

    npx expo export --platform android

Result: Successfully exported.
Bundling time: 6.263 seconds.

iOS:

    npx expo export --platform ios

Result: Successfully exported.
Bundling time: 5.183 seconds.

Both platform exports included all six product images.

These exports are production JavaScript bundles,
not standalone APK or IPA installation files.

## Current Limitations

- Payments are simulated.
- Authentication is demonstration-only.
- Order tracking is simulated.
- Product data is stored locally.
- No real delivery or payment backend is connected.
- Automated component and interaction tests remain future work.
- Standalone installation builds are not yet completed.
- Web support is not configured.

## Future Improvements

- Secure backend authentication
- Online payment integration
- Real-time delivery tracking
- Cloud database integration
- Image optimization
- Automated component and interaction testing
- Standalone Android and iOS release builds

## Repository

https://github.com/Cherry07683/luxe-box

## Conclusion

LuxÉ Box demonstrates the practical application of React Native concepts through a functional mobile shopping prototype.

The project integrates navigation, state management, API communication, local storage, validation, reusable components, and mobile interface design.