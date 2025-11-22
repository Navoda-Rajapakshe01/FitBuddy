# FitBuddy (Expo + Redux Toolkit)

Track workouts, water intake, and curated wellness tips with auth, dark mode, and persistence. Built with Expo, React Navigation, Redux Toolkit, redux-persist, Axios, and AsyncStorage.

## Project structure
- App.js (entry)
- src/navigation: RootNavigator (auth vs app), AuthNavigator, MainTabNavigator (tabs + Home stack with Tip details)
- src/screens: auth, home (Home + TipDetails), exercises, water, favorites, profile
- src/components: shared UI (buttons, inputs, cards, greeting)
- src/store: Redux Toolkit slices for auth, tips, favorites, water, exercise, theme + persisted store setup
- src/services: axios client, auth API, tips API
- src/theme: color palettes, spacing, typography, theme builder
- src/utils: validation, date helpers

## Mapping to assignment criteria
- **Authentication & validation**: Login/Register screens with required fields, email format, password length, confirm match, inline errors, disabled submit, dummy API calls via `services/authApi.js`, Redux auth slice persists token/user and drives navigation; greeting/profile show user name.
- **Navigation**: `RootNavigator` swaps Auth vs Main tabs; Auth stack (Login/Register); bottom tabs for Home/Exercises/Water/Favorites/Profile with Feather icons; Tip details in Home stack. Navigation theme sourced from Redux-driven theme slice.
- **Home + API list**: `tipsSlice` thunk fetches from `https://dummyjson.com/quotes?limit=20`; `HomeScreen` fetches on mount, pull-to-refresh, loading/error states, cards rendered via `TipCard`, opens `TipDetailsScreen`.
- **State management & interactions**: Redux Toolkit slices for tips, favorites (tips/exercises), water, exercise, theme, auth; actions to toggle favourites, add/reset water, toggle exercises, toggle theme, login/logout; water/exercise data reset per day with helpers; persisted with redux-persist/AsyncStorage.
- **Favourites**: Heart toggle in Tip details; `FavoritesScreen` shows favourited tips with empty state + navigation back to tips; persisted.
- **Water tracking**: `WaterTrackerScreen` shows progress, adds 250/500 ml, reset, percent of goal, persists history/daily state.
- **Exercise tracking**: Predefined workouts with completion toggles, summary of completed count, persists daily completions.
- **Profile & summary**: User info from auth slice, summary cards (favourites, workouts today, avg water), dark mode switch, logout clears state slices.
- **Styling & theming**: Central theme (light/dark palettes, spacing, typography), applied across components and navigation; Feather icons used in tabs/buttons/cards; Safe, responsive layout with rounded cards and padding.
- **Persistence**: redux-persist + AsyncStorage for auth, favorites, water, exercise, theme; data rehydrates on app restart.

## Setup & run
1. Install dependencies (after scaffolding with `npx create-expo-app fitbuddy` if starting fresh):
   ```bash
   npm install
   ```
2. Start the Expo dev server:
   ```bash
   npx expo start
   ```
3. Open on device or emulator from the Expo Dev Tools.

## Environment
Copy `.env.example` to `.env` if you want to override the API URL or add the optional exercises API key:
```
API_BASE_URL=https://dummyjson.com
EXPO_PUBLIC_API_NINJAS_KEY=<your_key>
```

## Dummy APIs used
- Login: `POST https://dummyjson.com/auth/login` with `{ username, password }`.
- Register: `POST https://dummyjson.com/users/add` with `{ firstName, lastName, email, username, password }`.
- Wellness tips: `GET https://dummyjson.com/quotes?limit=20`.

## Demo script suggestion
Record a short video showing: register → login → Home fetching tips → open tip detail & favourite → view Favourites screen → toggle exercises → add water amounts → visit Profile to see stats and toggle dark mode → logout.

## Optional commit ideas
- `chore: scaffold expo app and deps`
- `feat: navigation, theme provider, redux store`
- `feat: auth screens with validation and dummy api`
- `feat: tips feed with details and favourites`
- `feat: trackers for water and exercise`
- `feat: profile summary and dark mode`
