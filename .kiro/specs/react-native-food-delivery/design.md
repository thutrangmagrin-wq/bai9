# Design Document: React Native Food Delivery App

## Overview

A React Native food delivery application featuring user authentication, restaurant/food exploration, and profile management. The app uses a hybrid navigation architecture combining Stack Navigation for screen flows and Bottom Tab Navigation for main sections. State management leverages Context API for session-based authentication state and AsyncStorage for offline persistence of user credentials and profile data.

## Architecture

```mermaid
graph TD
    A[App.js] --> B[AuthContext Provider]
    B --> C{isLoggedIn?}
    C -->|false| D[AuthStack Navigator]
    C -->|true| E[MainStack Navigator]
    D --> D1[SignIn Screen]
    D --> D2[SignUp Screen]
    D --> D3[ForgotPassword Screen]
    E --> E1[MainTabNavigator]
    E1 --> E1A[Explorer Stack]
    E1 --> E1B[Profile Stack]
    E1A --> E1A1[Home Screen]
    E1A --> E1A2[FoodDetail Screen]
    E1B --> E1B1[Profile Screen]
    E1B --> E1B2[EditProfile Screen]
```

## Navigation Architecture

### 1. Root Router (App.js)

```typescript
// App.js - Root entry point with conditional navigation
interface AppProps {}

function App(): React.ReactElement {
  // Responsibilities:
  // - Initialize AuthContext provider
  // - Conditionally render AuthStack or MainStack based on isLoggedIn
  // - Handle app-level error boundaries
  // - Setup StatusBar and global styles
}
```

### 2. AuthStackNavigator

```typescript
// router/AuthStackNavigator.tsx
interface AuthStackParams {
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
}

function AuthStackNavigator(): React.ReactElement {
  // Responsibilities:
  // - Manage authentication flow screens
  // - Handle navigation between SignIn, SignUp, ForgotPassword
  // - Prevent back navigation from SignIn to previous auth screens
  // - Configure header options (hide header for auth screens)
}
```

### 3. MainTabNavigator

```typescript
// router/MainTabNavigator.tsx
interface MainTabParams {
  ExplorerStack: undefined;
  ProfileStack: undefined;
}

function MainTabNavigator(): React.ReactElement {
  // Responsibilities:
  // - Render bottom tab navigation with Explorer and Profile tabs
  // - Configure tab icons and labels
  // - Manage tab-level state persistence
  // - Handle tab switching animations
}
```

### 4. MainStackNavigator (Explorer Stack)

```typescript
// router/MainStackNavigator.tsx
interface ExplorerStackParams {
  Home: undefined;
  FoodDetail: { foodId: string; foodName: string };
}

function ExplorerStackNavigator(): React.ReactElement {
  // Responsibilities:
  // - Manage explorer/home flow screens
  // - Handle navigation to FoodDetail with food ID parameter
  // - Configure header with back button
}
```

### 5. ProfileStackNavigator

```typescript
// router/ProfileStackNavigator.tsx
interface ProfileStackParams {
  Profile: undefined;
  EditProfile: undefined;
}

function ProfileStackNavigator(): React.ReactElement {
  // Responsibilities:
  // - Manage profile flow screens
  // - Handle navigation between Profile and EditProfile
  // - Configure header options
}
```

## Context API Setup

### AuthContext

```typescript
// context/AuthContext.tsx

interface User {
  id: string;
  email: string;
  name: string;
  title?: string;
  bio?: string;
  avatar?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (user: Partial<User>) => Promise<void>;
  restoreToken: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

function AuthProvider({ children }: AuthProviderProps): React.ReactElement {
  // State:
  // - isLoggedIn: boolean (from AsyncStorage on app start)
  // - user: User | null (from AsyncStorage)
  // - loading: boolean (during token restoration)
  
  // Responsibilities:
  // - Initialize authentication state from AsyncStorage
  // - Provide signIn, signUp, signOut methods
  // - Persist isLoggedIn and user data to AsyncStorage
  // - Handle token restoration on app launch
  // - Manage loading state during async operations
}

function useAuth(): AuthContextType {
  // Hook to access AuthContext
  // Throws error if used outside AuthProvider
}
```

## AsyncStorage Integration

```typescript
// utils/storage.ts

interface StorageKeys {
  IS_LOGGED_IN: 'isLoggedIn';
  USER_DATA: 'userData';
  AUTH_TOKEN: 'authToken';
}

async function saveAuthState(isLoggedIn: boolean): Promise<void> {
  // Precondition: isLoggedIn is boolean
  // Postcondition: AsyncStorage contains isLoggedIn value
  // Side effect: Persists to device storage
}

async function getAuthState(): Promise<boolean> {
  // Precondition: AsyncStorage initialized
  // Postcondition: Returns boolean or false if not found
  // Side effect: None (read-only)
}

async function saveUserData(user: User): Promise<void> {
  // Precondition: user is valid User object
  // Postcondition: AsyncStorage contains serialized user data
  // Side effect: Persists to device storage
}

async function getUserData(): Promise<User | null> {
  // Precondition: AsyncStorage initialized
  // Postcondition: Returns User object or null if not found
  // Side effect: None (read-only)
}

async function clearAuthData(): Promise<void> {
  // Precondition: AsyncStorage initialized
  // Postcondition: All auth-related data cleared from storage
  // Side effect: Removes data from device storage
}
```

## Screen Components

### 1. SignIn Screen

```typescript
// screens/auth/SignInScreen.tsx

interface SignInScreenProps {
  navigation: StackNavigationProp<AuthStackParams, 'SignIn'>;
}

function SignInScreen({ navigation }: SignInScreenProps): React.ReactElement {
  // State:
  // - email: string
  // - password: string
  // - loading: boolean
  // - error: string | null
  
  // Responsibilities:
  // - Render email and password input fields
  // - Render SignIn button
  // - Render Google and Facebook login buttons (UI only)
  // - Handle form validation
  // - Call useAuth().signIn() on submit
  // - Navigate to Home on successful login
  // - Display error messages
  // - Provide navigation to SignUp and ForgotPassword screens
  
  // Key Functions:
  // - handleSignIn(): Promise<void>
  // - handleGoogleLogin(): void (UI only)
  // - handleFacebookLogin(): void (UI only)
  // - validateEmail(email: string): boolean
  // - validatePassword(password: string): boolean
}
```

### 2. SignUp Screen

```typescript
// screens/auth/SignUpScreen.tsx

interface SignUpScreenProps {
  navigation: StackNavigationProp<AuthStackParams, 'SignUp'>;
}

function SignUpScreen({ navigation }: SignUpScreenProps): React.ReactElement {
  // State:
  // - email: string
  // - password: string
  // - confirmPassword: string
  // - name: string
  // - loading: boolean
  // - error: string | null
  
  // Responsibilities:
  // - Render form fields: name, email, password, confirm password
  // - Render SignUp button
  // - Handle form validation
  // - Call useAuth().signUp() on submit
  // - Navigate to Home on successful signup
  // - Display error messages
  // - Provide navigation back to SignIn
  
  // Key Functions:
  // - handleSignUp(): Promise<void>
  // - validateForm(): boolean
  // - validateEmail(email: string): boolean
  // - validatePassword(password: string): boolean
  // - passwordsMatch(): boolean
}
```

### 3. Home/Explorer Screen

```typescript
// screens/main/HomeScreen.tsx

interface HomeScreenProps {
  navigation: StackNavigationProp<ExplorerStackParams, 'Home'>;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  discount?: number;
}

function HomeScreen({ navigation }: HomeScreenProps): React.ReactElement {
  // State:
  // - searchQuery: string
  // - categories: Category[]
  // - popularItems: FoodItem[]
  // - saleItems: FoodItem[]
  // - loading: boolean
  
  // Responsibilities:
  // - Render search bar
  // - Render horizontal scrollable categories list
  // - Render popular items with FlatList
  // - Render sale-off items with discount badges
  // - Handle search query changes
  // - Navigate to FoodDetail on item tap
  // - Fetch initial data on mount
  
  // Key Functions:
  // - handleSearch(query: string): void
  // - handleCategorySelect(categoryId: string): void
  // - handleFoodItemPress(foodId: string, foodName: string): void
  // - fetchCategories(): Promise<Category[]>
  // - fetchPopularItems(): Promise<FoodItem[]>
  // - fetchSaleItems(): Promise<FoodItem[]>
  // - renderCategoryItem(category: Category): React.ReactElement
  // - renderFoodItem(item: FoodItem): React.ReactElement
}
```

### 4. FoodDetail Screen

```typescript
// screens/main/FoodDetailScreen.tsx

interface FoodDetailScreenProps {
  navigation: StackNavigationProp<ExplorerStackParams, 'FoodDetail'>;
  route: RouteProp<ExplorerStackParams, 'FoodDetail'>;
}

interface FoodDetail extends FoodItem {
  description: string;
  ingredients: string[];
  reviews: Review[];
  restaurantId: string;
  restaurantName: string;
}

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

function FoodDetailScreen({ navigation, route }: FoodDetailScreenProps): React.ReactElement {
  // State:
  // - foodDetail: FoodDetail | null
  // - quantity: number
  // - loading: boolean
  
  // Responsibilities:
  // - Fetch and display food details
  // - Display food image, name, price, rating
  // - Display description and ingredients
  // - Display customer reviews
  // - Handle quantity selection
  // - Render add to cart button
  // - Navigate back on close
  
  // Key Functions:
  // - fetchFoodDetail(foodId: string): Promise<FoodDetail>
  // - handleAddToCart(): void
  // - handleQuantityChange(quantity: number): void
  // - renderReviewItem(review: Review): React.ReactElement
}
```

### 5. Profile Screen

```typescript
// screens/main/ProfileScreen.tsx

interface ProfileScreenProps {
  navigation: StackNavigationProp<ProfileStackParams, 'Profile'>;
}

function ProfileScreen({ navigation }: ProfileScreenProps): React.ReactElement {
  // State:
  // - user: User (from AuthContext)
  
  // Responsibilities:
  // - Display user avatar
  // - Display user info (name, title, bio)
  // - Render edit profile button
  // - Render sign out button
  // - Navigate to EditProfile on edit button press
  // - Handle sign out with confirmation
  
  // Key Functions:
  // - handleEditProfile(): void
  // - handleSignOut(): Promise<void>
  // - showSignOutConfirmation(): void
}
```

### 6. EditProfile Screen

```typescript
// screens/main/EditProfileScreen.tsx

interface EditProfileScreenProps {
  navigation: StackNavigationProp<ProfileStackParams, 'EditProfile'>;
}

function EditProfileScreen({ navigation }: EditProfileScreenProps): React.ReactElement {
  // State:
  // - name: string
  // - title: string
  // - bio: string
  // - avatar: string | null
  // - loading: boolean
  
  // Responsibilities:
  // - Render editable form fields
  // - Handle avatar image selection
  // - Validate form data
  // - Call useAuth().updateProfile() on save
  // - Navigate back on successful save
  // - Display error messages
  
  // Key Functions:
  // - handleSaveProfile(): Promise<void>
  // - handleSelectAvatar(): Promise<void>
  // - validateForm(): boolean
}
```

## Custom Components

### 1. CustomTextInput

```typescript
// components/CustomTextInput.tsx

interface CustomTextInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  style?: StyleProp<ViewStyle>;
  error?: string;
}

function CustomTextInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  editable = true,
  style,
  error,
}: CustomTextInputProps): React.ReactElement {
  // Responsibilities:
  // - Render TextInput with consistent styling
  // - Display error message below input if provided
  // - Handle text changes via onChangeText callback
  // - Support secure text entry for passwords
  // - Support different keyboard types
  // - Apply custom styles
  
  // Key Functions:
  // - None (presentational component)
}
```

### 2. IconButton

```typescript
// components/IconButton.tsx

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

function IconButton({
  icon,
  onPress,
  size = 24,
  color = '#000',
  style,
  disabled = false,
}: IconButtonProps): React.ReactElement {
  // Responsibilities:
  // - Render pressable icon button
  // - Handle press events
  // - Support size and color customization
  // - Support disabled state
  // - Apply custom styles
  
  // Key Functions:
  // - None (presentational component)
}
```

## Data Flow

### Authentication Flow

```
1. App Launch
   ├─ AuthProvider initializes
   ├─ restoreToken() called
   ├─ AsyncStorage checked for isLoggedIn
   ├─ If true: user data loaded, MainStack shown
   └─ If false: AuthStack shown

2. SignIn/SignUp
   ├─ User enters credentials
   ├─ Form validated
   ├─ API call made (mock)
   ├─ On success:
   │  ├─ User data saved to AuthContext
   │  ├─ isLoggedIn saved to AsyncStorage
   │  └─ MainStack shown
   └─ On error: Error message displayed

3. SignOut
   ├─ User taps SignOut button
   ├─ Confirmation dialog shown
   ├─ On confirm:
   │  ├─ AuthContext cleared
   │  ├─ AsyncStorage cleared
   │  └─ AuthStack shown
   └─ On cancel: Dialog dismissed
```

### Home Screen Data Flow

```
1. HomeScreen Mount
   ├─ Fetch categories
   ├─ Fetch popular items
   ├─ Fetch sale items
   └─ Render UI with data

2. Search Query Change
   ├─ Update searchQuery state
   ├─ Filter items based on query
   └─ Re-render FlatList

3. Food Item Press
   ├─ Extract foodId and foodName
   ├─ Navigate to FoodDetail with params
   └─ FoodDetail fetches full details
```

## Project Structure

```
src/
├── App.js                          # Root entry point
├── router/
│   ├── AuthStackNavigator.tsx
│   ├── MainTabNavigator.tsx
│   ├── MainStackNavigator.tsx
│   └── ProfileStackNavigator.tsx
├── screens/
│   ├── auth/
│   │   ├── SignInScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   └── main/
│       ├── HomeScreen.tsx
│       ├── FoodDetailScreen.tsx
│       ├── ProfileScreen.tsx
│       └── EditProfileScreen.tsx
├── components/
│   ├── CustomTextInput.tsx
│   └── IconButton.tsx
├── context/
│   └── AuthContext.tsx
├── utils/
│   └── storage.ts
└── styles/
    └── theme.ts
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Sign In State Consistency

For any valid email and password, after successful sign in, isLoggedIn must be true and user data must be persisted to AsyncStorage.

**Validates: Requirements 1.1, 1.6, 13.1**

### Property 2: Sign Up State Consistency

For any valid email, password, and name, after successful sign up, isLoggedIn must be true and user data must be persisted to AsyncStorage.

**Validates: Requirements 2.1, 2.6, 13.1**

### Property 3: Sign Out State Consistency

For any authenticated user, after sign out, isLoggedIn must be false, user must be null, and all authentication data must be cleared from AsyncStorage.

**Validates: Requirements 13.5, 19.2, 19.3**

### Property 4: Authentication Stack Visibility

For any app state, when isLoggedIn is false, the AuthStack must be displayed and MainStack must not be accessible.

**Validates: Requirements 16.1, 16.3**

### Property 5: Main Stack Visibility

For any app state, when isLoggedIn is true, the MainStack with bottom tab navigation must be displayed and AuthStack must not be accessible.

**Validates: Requirements 16.2, 16.4**

### Property 6: Session Restoration Round Trip

For any user who was logged in before app restart, after the app restarts, the user must be automatically logged in with the same user data restored from AsyncStorage.

**Validates: Requirements 13.2, 13.3**

### Property 7: User Data Persistence Round Trip

For any user profile update, after updateProfile is called, the updated user data must be persisted to AsyncStorage and retrievable on next app launch.

**Validates: Requirements 11.4, 13.1**

### Property 8: Food Item Display Completeness

For any food item displayed on the Home screen, the item must show name, price, image, and rating.

**Validates: Requirements 5.2**

### Property 9: Sale Item Discount Badge Display

For any food item with a discount value, the item must display a discount badge showing the discount percentage.

**Validates: Requirements 6.3, 6.4**

### Property 10: Food Detail Navigation

For any food item tapped on the Home screen, the system must navigate to FoodDetail screen with the correct food ID parameter.

**Validates: Requirements 8.1**

### Property 11: Food Detail Information Completeness

For any food item on the FoodDetail screen, the screen must display name, price, image, rating, description, and ingredients.

**Validates: Requirements 8.2**

### Property 12: Profile Information Display

For any authenticated user, the Profile screen must display the user's avatar, name, title, and bio.

**Validates: Requirements 10.1**

### Property 13: Loading State During Sign In

For any sign in operation, the loading state must be true during the operation and false after completion.

**Validates: Requirements 15.1, 15.2**

### Property 14: Loading State During Sign Up

For any sign up operation, the loading state must be true during the operation and false after completion.

**Validates: Requirements 15.3, 15.4**

### Property 15: Loading State During Profile Update

For any profile update operation, the loading state must be true during the operation and false after completion.

**Validates: Requirements 15.5, 15.6**

### Property 16: Bottom Tab Navigation Functionality

For any MainStack display, both Explorer and Profile tabs must be present and tappable, and switching tabs must display the correct screen.

**Validates: Requirements 17.1, 17.2, 17.3**

### Property 17: Stack Navigation Back Button

For any screen pushed onto a navigation stack, tapping the back button must pop the screen and return to the previous screen.

**Validates: Requirements 18.2, 18.4**

### Property 18: Email Validation

For any email input, emails without @ symbol or without a domain must be marked as invalid, and valid email formats must be marked as valid.

**Validates: Requirements 24.1, 24.2, 24.3**

### Property 19: Password Validation

For any password input, passwords shorter than 8 characters must be marked as invalid, and passwords with 8 or more characters must be marked as valid.

**Validates: Requirements 25.1, 25.2**

### Property 20: Password Match Validation

For any sign up operation, if passwords do not match, the system must display an error message.

**Validates: Requirements 25.3**

## Error Handling

### Authentication Errors

```typescript
// SignIn/SignUp Errors:
// - Invalid email format → Display "Please enter a valid email"
// - Password too short → Display "Password must be at least 8 characters"
// - User already exists → Display "Email already registered"
// - Network error → Display "Network error. Please try again"
// - Invalid credentials → Display "Invalid email or password"

// Recovery:
// - User can retry after fixing input
// - User can navigate to ForgotPassword for password reset
// - User can navigate to SignUp if account doesn't exist
```

### Data Persistence Errors

```typescript
// AsyncStorage Errors:
// - Storage quota exceeded → Log error, continue with in-memory state
// - Storage unavailable → Log error, continue with in-memory state
// - Corrupted data → Clear storage, reset to initial state

// Recovery:
// - App continues functioning with in-memory state
// - Data re-synced on next successful operation
```

## Testing Strategy

### Unit Testing

- AuthContext: Test signIn, signUp, signOut, updateProfile methods
- Storage utilities: Test save/get/clear operations
- Custom components: Test CustomTextInput and IconButton rendering and interactions
- Screen components: Test state management and navigation calls

### Property-Based Testing

- Authentication state transitions: Verify state consistency after operations
- Data persistence: Verify AsyncStorage data matches context state
- Navigation state: Verify correct navigator shown based on isLoggedIn

### Integration Testing

- Full auth flow: SignUp → SignIn → Home → SignOut
- Profile editing: Edit profile → Save → Verify persistence
- Navigation: Verify all screen transitions work correctly
