# Habit Tracker Mobile

Habit Tracker Mobile is a simple and focused mobile application for building and maintaining daily habits. It is built with Expo and React Native and stores data locally on the device so users can track progress offline.

## Features

- Create and manage a list of habits
- Mark habits as completed for the current day
- View basic statistics about your streaks and completion rate
- Persistent local storage using AsyncStorage
- Simple navigation between Home, Habits, Stats, and Settings screens

## Technology Stack

- React Native with Expo
- React Navigation
- AsyncStorage for local data persistence
- Playwright for basic end-to-end tests

## Getting Started

### Prerequisites

- Node.js and npm installed
- Expo CLI installed globally (`npm install -g expo-cli`) or use `npx expo`

### Installation

1. Clone the repository:
   - using SSH: `git clone git@github.com:ndzd2/habit-tracker-mobile.git`
   - or using HTTPS: `git clone https://github.com/ndzd2/habit-tracker-mobile.git`
2. Change directory:
   - `cd habit-tracker`
3. Install dependencies:
   - `npm install`

### Running the App

- Start the development server:
  - `npm start`
- Run on a specific platform:
  - Android: `npm run android`
  - iOS: `npm run ios`
  - Web: `npm run web`

## Tests

This project includes basic end-to-end tests written with Playwright.

- Run the tests:
  - `npm run test:e2e`

## License

This project is distributed under a proprietary license. See the [LICENSE](LICENSE) file for full terms and conditions.
