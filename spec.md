
# SPEC.md

AI-Powered Smart Nutrition Tracker
Single Source of Truth for Spec-Driven Development

**Project type:** AI-powered nutrition and wellness website  
**AI provider:** Google Gemini API  
**Frontend:** React.js  
**Backend:** Node.js + Express.js  
**Database:** MongoDB  
**Architecture:** MERN stack  
**Target users:** Adults aged 18 and above  
**Specification status:** Initial development specification  
**Primary implementation agent:** Codex

---

## 1. Project Overview

The AI-Powered Smart Nutrition Tracker is a personalized nutrition-tracking website that helps users understand their food intake, monitor nutritional consumption, track physical activity, and receive food recommendations based on their individual requirements.

Users can describe the food they have eaten using text or upload an image of their meal. The system uses Google Gemini AI to identify the food and estimate its nutritional content, including calories, protein, carbohydrates, fats, and other available nutrients.

The website uses the user's age, height, weight, activity level, dietary preferences, weight goal, and food allergies to personalize nutrition targets and recommendations.

The system also tracks estimated calories burned through physical activity, calculates the remaining daily nutrition budget, suggests suitable foods, and generates daily and weekly nutrition reports.

**Core principle:** AI handles meal interpretation, food analysis, explanations, and personalized recommendations. The backend validates inputs, calculates totals, enforces allergy restrictions, manages user data, and maintains consistent nutrition records.

## 2. Project Objectives

1. Analyze meals using text descriptions and uploaded food images.
2. Estimate the nutritional content of individual foods and complete meals.
3. Calculate personalized daily nutrition targets.
4. Support weight maintenance, gradual weight gain, and gradual weight loss goals.
5. Track consumed calories, protein, carbohydrates, fats, and other supported nutrients.
6. Estimate calories burned through physical activity.
7. Calculate remaining daily nutrition using consumed food, activity, and daily targets.
8. Identify food allergies and exclude unsafe recommendations.
9. Recommend foods based on remaining nutrition and user preferences.
10. Generate daily and weekly AI-assisted reports.
11. Display progress through charts, summaries, and nutrition cards.
12. Maintain historical meal, activity, and report records.
13. Provide a responsive, easy-to-use interface.

## 3. Technology Stack

### Frontend

- React.js
- Vite
- JavaScript or TypeScript, selected consistently for the project
- React Router for navigation
- Axios or Fetch API for backend communication
- Recharts for charts
- A consistent responsive CSS framework or component system

### Backend

- Node.js
- Express.js
- REST API architecture
- Google Gemini API through the official supported SDK
- Zod or an equivalent validation library
- Authentication middleware
- Centralized error handling

### Database

- MongoDB
- Mongoose for schema definitions and database operations

### AI and supporting services

- Gemini text generation for nutrition explanations and reports
- Gemini vision-capable model for meal image analysis
- A verified nutrition database for nutritional reference values
- Backend nutrition calculation utilities for arithmetic and totals

### Development tools

- Git and GitHub
- npm
- Visual Studio Code
- Codex for spec-driven implementation
- `.env` for secrets and local configuration

The implementation must verify that the configured Gemini model supports the required text or image task. Do not hardcode an assumed model name without checking current API availability.

## 4. User Roles

### Guest

- Can view the landing page and project information.
- Can register or sign in.
- Cannot access another user's personal nutrition data.

### Registered user

- Can manage their profile and goals.
- Can record and analyze meals.
- Can upload meal images.
- Can log activities.
- Can manage allergies and dietary preferences.
- Can receive food recommendations.
- Can view daily and weekly reports.
- Can edit or delete their own records.

### Administrator

An administrator interface is optional and is not required for the first version. The system must not expose user records or API secrets through public endpoints.

## 5. User Registration and Authentication

Implement:

- User registration with name, email, and password.
- Login and logout.
- Password hashing using a secure password-hashing library.
- Secure session or token-based authentication.
- Protected backend routes.
- Profile management.
- User-specific data access.
- Logout and session expiration handling.

Never store plain-text passwords. Never place the Gemini API key in frontend code.

## 6. User Profile and Personalization

Collect the following information during onboarding:

- Name
- Age, restricted to 18 or older
- Height in centimetres
- Current weight in kilograms
- Goal weight in kilograms, if applicable
- Biological sex parameter needed by the selected energy-estimation formula, with a suitable explanation and privacy-conscious handling
- Physical activity level
- Primary goal: maintain weight, gain weight, or lose weight
- Dietary preference: unrestricted, vegetarian, or vegan
- Food allergies
- Optional dietary exclusions
- Preferred measurement units
- Optional meal preferences

Validate every field on the backend.

Height and weight must be positive and within configurable reasonable limits. Invalid or missing values must produce a clear validation message.

Users must be able to update their profile. Historical records must remain associated with the profile values and dates under which they were created.

## 7. Main Website Pages

### 7.1 Landing page

Display:

- Project name and short description
- Main features
- How the application works
- Benefits of nutrition tracking
- Sign-up and login navigation
- Privacy and health-information disclaimer

### 7.2 Onboarding and profile page

Allow users to enter their personal information, nutrition goal, activity level, dietary preferences, and allergies.

Do not generate personalized targets until the required profile information has been validated.

### 7.3 Dashboard

Display:

- Today's calorie target
- Calories consumed
- Estimated calories burned
- Remaining calorie budget
- Protein consumed and remaining
- Carbohydrates consumed and remaining
- Fat consumed and remaining
- Meal history for today
- Activity history for today
- Goal progress
- Personalized food recommendations
- Daily summary
- Link to weekly report

Provide loading, empty, and error states.

### 7.4 Food tracker

Support two input methods:

*Method A: Text input**

- User enters a meal description.
- Example: "Two chapatis, one bowl of dal, and a bowl of curd."
- User may specify ingredients, cooking method, serving size, and quantity.
- Gemini interprets the description and returns structured food information.

*Method B: Image upload**

- User uploads a meal photograph.
- Supported formats: JPEG, PNG, and WebP, subject to configured file limits.
- The server validates the file type and size.
- Gemini analyzes the visible food.
- The interface displays candidate food items, estimated portions, confidence or uncertainty notes, and nutritional estimates.
- The user confirms or corrects the detected foods before saving.

Both methods must allow editing the food name, quantity, serving size, and portion in grams.

An image must not automatically become a confirmed meal record without appropriate user confirmation.

### 7.5 Meal analysis page

For each food item, display:

- Food name
- Estimated serving size in grams
- Calories in kcal
- Protein in grams
- Carbohydrates in grams
- Total fat in grams
- Fibre, sugar, saturated fat, sodium, and other nutrients when reliable data is available
- Ingredient or preparation assumptions
- Nutrition source and estimation limitations

For complete meals, display individual food estimates and the combined total.

Clearly distinguish estimated values from verified reference values. Never claim that a photograph provides exact calories or exact portion weight.

### 7.6 Activity tracker

Allow users to record:

- Activity type
- Duration in minutes
- Optional distance or intensity
- Activity date and time
- Estimated calories burned

Initial activity types:

- Walking
- Running
- Cycling
- Swimming
- Yoga
- Other activity

Use a documented MET-based or similarly validated estimation method. Store the method and relevant inputs where practical. Do not claim wearable-device accuracy.

Allow users to edit or delete activity records.

### 7.7 Food suggestions page

Recommend foods based on:

- Remaining calorie budget
- Remaining protein
- Remaining carbohydrates
- Remaining fat
- Dietary preference
- Food allergies
- Optional exclusions
- Foods already consumed
- User's stated goal

Display each recommendation's serving size, estimated nutrition, and reason for recommendation.

Provide alternatives if a suggested food is unavailable or unsuitable.

### 7.8 Daily summary page

Show:

- Total calories consumed
- Estimated calories burned
- Daily calorie target
- Remaining calorie budget
- Protein, carbohydrate, and fat totals
- Meal-by-meal breakdown
- Activity breakdown
- Goal progress
- Suggestions for the rest of the day
- AI-generated plain-language summary

The summary must use saved records, not unsupported AI-generated numbers.

### 7.9 Weekly summary page

Show:

- Total and average daily calorie intake
- Average protein, carbohydrate, and fat intake
- Activity duration and estimated calories burned
- Daily adherence to the user's selected targets
- Days with incomplete tracking
- Meal and activity trends
- Suggested improvements
- AI-generated weekly insights

Use a clearly defined date range, with the user's local timezone applied consistently.

Weekly reports must distinguish between tracked data and missing data. Do not invent meals, activities, or measurements for days without records.

### 7.10 Settings and privacy page

Allow users to:

- Update profile information
- Change goals
- Update allergies and dietary preferences
- Review privacy information
- Delete individual records
- Request account deletion
- Log out

Changes to allergies must immediately affect subsequent recommendations.

## 8. Nutrition Target Calculation

The backend is the authoritative source for nutrition calculations.

### 8.1 Basal metabolic rate

For adults, an initial implementation may use the Mifflin–St Jeor equation.

For the male equation:

BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(years) + 5

For the female equation:

BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(years) − 161

Explain which parameter is used by the selected formula. Provide an inclusive, privacy-conscious way to handle users for whom these equations are not appropriate, without silently assigning an inaccurate parameter.

### 8.2 Estimated daily energy expenditure

TDEE = BMR × Activity Factor

Initial configurable activity factors:

- Sedentary: 1.20
- Light activity: 1.375
- Moderate activity: 1.55
- High activity: 1.725

These are estimates, not measurements of actual energy expenditure.

### 8.3 Goal adjustment

Support:

- Weight maintenance
- Gradual weight loss
- Gradual weight gain

The calorie adjustment must be configurable, conservative, and validated for safety. Do not use an aggressive deficit or surplus by default. Provide an appropriate warning or professional-guidance message when a target may be unsuitable.

The target must be recalculated when the user updates relevant profile details or goals. Record the calculation method and effective date.

### 8.4 Macronutrient targets

Calculate initial protein, fat, and carbohydrate targets using a documented, configurable approach.

An initial general-purpose implementation may use:

- Protein: approximately 0.8 g per kg of body weight as a baseline reference, with goal-specific adjustments only when justified.
- Fat: a configurable proportion of total target energy.
- Carbohydrates: remaining target energy after protein and fat.

Example calculation:

Protein calories = protein grams × 4

Fat calories = fat grams × 9

Carbohydrate grams = (target calories − protein calories − fat calories) ÷ 4

Do not present baseline values as personalized medical prescriptions. Validate the outputs and avoid negative carbohydrate targets. If a target cannot be calculated safely, request clarification or use a documented fallback.

## 9. Daily Nutrition Accounting

Maintain the following values for each user and date:

- Target calories
- Food calories consumed
- Protein consumed
- Carbohydrates consumed
- Fat consumed
- Other supported nutrients consumed
- Estimated activity calories burned
- Remaining nutrition values

For each tracked nutrient:

Remaining nutrient = Daily target − Confirmed food intake

A remaining value below zero means the recorded intake exceeds the selected target; it must not be silently changed to zero in the underlying data.

### Calorie budget

Use one explicitly defined accounting method throughout the application.

For the initial implementation:

Remaining calorie budget = Daily calorie target + Activity adjustment − Food calories consumed

The activity adjustment must be configurable. Do not count activity twice if the daily target already incorporates it.

Display the calorie target, activity adjustment, consumed calories, and remaining budget separately so that users understand the calculation.

Use the same accounting method in the dashboard, recommendations, daily report, and weekly report.

## 10. Food Allergy and Dietary Restriction Engine

Allergy handling is a critical safety requirement.

Users may add:

- Food allergens
- Ingredient-specific allergies
- Optional dietary exclusions
- Vegetarian or vegan preference

Requirements:

1. Store allergies in a normalized, structured form.
2. Check every recommended food and known ingredient against the user's restrictions.
3. Exclude foods with known allergen conflicts before presenting recommendations.
4. Check ingredient lists, aliases, and common ingredient variants where data is available.
5. Treat unknown or incomplete ingredient information conservatively.
6. Do not allow Gemini alone to decide whether a food is safe.
7. Do not rely only on a text similarity match to establish allergen safety.
8. Mark uncertain ingredients for user review instead of labelling a food allergen-free.
9. Recheck restrictions when a user changes their allergy profile.
10. Include a disclaimer that food identification and ingredient information may be incomplete and that users must verify labels and cross-contamination information.

If the allergy filter cannot determine whether a recommendation is suitable, omit the recommendation or request clarification.

The system must never claim that a meal is guaranteed safe for a person with a food allergy.

## 11. Gemini AI Integration

Gemini is responsible for the following tasks.

### 11.1 Meal interpretation

Convert text or image input into structured candidate food items, quantities when estimable, ingredient assumptions, and nutrition-analysis inputs.

### 11.2 Nutrition explanation

Explain the nutrition values using the verified reference data and clearly marked estimates.

### 11.3 Personalized food recommendations

Generate explanations and suitable candidate foods based on backend-computed remaining nutrition and the user's preferences.

### 11.4 Daily summary

Explain the day's saved food and activity data in simple language.

### 11.5 Weekly insights

Describe patterns and possible improvements using actual weekly records.

 11.6 AI output rules

- Request structured JSON for machine-readable responses.
- Validate every AI response against a backend schema.
- Reject malformed or incomplete responses.
- Never trust AI-generated numbers as the final source of truth for totals.
- Calculate arithmetic in backend utilities.
- Do not fabricate nutrition facts, references, meal records, or activities.
- Mark uncertain identification or portion estimates.
- Keep the Gemini API key on the server.
- Add request timeouts, rate limiting, and safe retry handling.
- Log technical errors without exposing secrets or sensitive user information.
- Use the configured model only if it supports the required operation.
- Handle quota errors, authentication errors, unavailable models, invalid output, and service outages gracefully.

If Gemini is unavailable, show a useful error and preserve any user-entered information. Where a verified nutrition database supports it, allow basic manual food logging without AI.

## 12. Nutrition Data Source and Accuracy

Do not rely exclusively on the language model's memory for nutritional values.

Use a verified food-composition database or a maintained nutrition dataset. Each nutrition record should contain, where available:

- Food name
- Canonical food identifier
- Nutrients per 100 g
- Serving conversion
- Ingredient or allergen metadata
- Data source
- Source version or update date

Nutrition for a portion is calculated from its per-100-g reference value:

Portion nutrient = Reference nutrient per 100 g × Portion grams ÷ 100

For mixed dishes, estimate the ingredients and their quantities, then calculate the sum when reliable ingredient data is available.

If the food cannot be matched reliably, show an estimate with its assumptions or ask the user to select a better match. Do not silently invent a verified database match.

## 13. Database Design

Use MongoDB collections with Mongoose schemas and appropriate indexes.

 User

- `_id`
- `name`
- `email`
- `passwordHash`
- `profile`: age, height, current weight, goal weight, formula parameter
- `activityLevel`
- `goal`
- `dietaryPreference`
- `allergies`
- `foodExclusions`
- `timezone`
- `createdAt`
- `updatedAt`

 Meal

- `_id`
- `userId`
- `consumedAt`
- `inputType`: text or image
- `originalDescription`
- `imageReference`, if applicable
- `items`: food name, canonical ID, serving grams, nutrients, source, confidence/uncertainty
- `totalNutrition`
- `status`: draft or confirmed
- `createdAt`
- `updatedAt`

 Activity

- `_id`
- `userId`
- `activityType`
- `durationMinutes`
- `distance`, if provided
- `intensity`, if provided
- `estimatedCaloriesBurned`
- `calculationMethod`
- `recordedAt`
- `createdAt`

 NutritionTarget

- `_id`
- `userId`
- `effectiveDate`
- `goal`
- `targetCalories`
- `proteinGrams`
- `carbohydrateGrams`
- `fatGrams`
- `calculationMethod`
- `profileSnapshot`

 NutritionReport

- `_id`
- `userId`
- `periodType`: daily or weekly
- `periodStart`
- `periodEnd`
- `computedTotals`
- `summaryText`
- `recommendations`
- `createdAt`

Use references or embedded documents consistently. Index user IDs and record timestamps for efficient date-range queries.

Store timestamps in UTC and convert to the user's configured timezone for reporting.

Protect all records by authenticated ownership. A user must never access, modify, or delete another user's data.

## 14. REST API Specification

Use a consistent response format and validate all inputs.

 Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

 Profile and goals

- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/nutrition/targets`
- `POST /api/nutrition/targets/recalculate`

 Meal operations

- `POST /api/meals/analyze-text`
- `POST /api/meals/analyze-image`
- `POST /api/meals`
- `GET /api/meals`
- `GET /api/meals/:id`
- `PUT /api/meals/:id`
- `DELETE /api/meals/:id`

 Activity operations

- `POST /api/activities`
- `GET /api/activities`
- `PUT /api/activities/:id`
- `DELETE /api/activities/:id`

 Dashboard and recommendations

- `GET /api/dashboard?date=YYYY-MM-DD`
- `GET /api/nutrition/daily-summary?date=YYYY-MM-DD`
- `GET /api/nutrition/weekly-summary?startDate=YYYY-MM-DD`
- `POST /api/recommendations`

 Settings and account

- `PUT /api/profile/allergies`
- `PUT /api/profile/preferences`
- `DELETE /api/account`

The backend must enforce authentication and authorization for all private endpoints.

Use standard HTTP status codes. Return safe, structured errors such as:

- `400 INVALID_INPUT`
- `401 UNAUTHENTICATED`
- `403 FORBIDDEN`
- `404 NOT_FOUND`
- `409 CONFLICT`
- `413 FILE_TOO_LARGE`
- `422 ANALYSIS_UNCERTAIN`
- `429 RATE_LIMITED`
- `502 AI_PROVIDER_ERROR`
- `503 AI_UNAVAILABLE`
- `500 INTERNAL_ERROR`

Do not return stack traces, database credentials, or API keys to the frontend.

## 15. Frontend Design Requirements

Use a clean, modern health-dashboard design.

 Visual style

- White or light neutral background
- Green as the primary accent
- Readable typography
- Clear nutrition cards
- Consistent spacing
- Accessible contrast
- Responsive layouts for mobile, tablet, and desktop
- Charts with readable labels
- Consistent button, form, and error styles

 Main navigation

- Dashboard
- Food Tracker
- Activity Tracker
- Food Suggestions
- Reports
- Profile and Settings

 Dashboard cards

- Calories consumed
- Calories remaining
- Estimated calories burned
- Protein progress
- Carbohydrate progress
- Fat progress

Use progress indicators and charts without hiding actual numeric values.

 User experience

- Loading indicators during AI analysis
- Clear upload validation
- Meal confirmation before saving
- Editable meal quantities
- Empty states for new users
- Error messages with a retry option where appropriate
- Confirmation before destructive actions
- Accessible labels and keyboard navigation
- No fake data presented as real user data

## 16. Security and Privacy

- Store API keys and secrets only in backend environment variables.
- Validate and sanitize incoming data.
- Apply request-size and image-upload limits.
- Verify actual uploaded file types.
- Use secure authentication and authorization.
- Apply rate limits to authentication and AI endpoints.
- Restrict cross-origin access to configured origins.
- Never expose MongoDB credentials.
- Avoid logging passwords, tokens, meal images, or unnecessary health information.
- Use safe image storage and deletion practices.
- Do not execute uploaded files.
- Use HTTPS in production.
- Provide clear privacy and account-deletion behavior.
- Request only data needed for the stated functionality.

## 17. Environment Configuration

Create `server/.env.example` with placeholders, not real secrets.

Example:

NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/smart_nutrition_tracker
GEMINI_API_KEY=
GEMINI_TEXT_MODEL=
GEMINI_VISION_MODEL=
CLIENT_ORIGIN=<http://localhost:5173>
SESSION_SECRET=
REQUEST_TIMEOUT_MS=45000

The actual environment variable names must match the server configuration.

Requirements:

- Validate environment variables at server startup.
- Fail with a clear configuration error if a required secret is missing.
- Never commit `.env` to version control.
- Provide `.env.example` in the repository.
- Do not print API key values in logs.
- Verify configured Gemini models against the current supported API.
- Support separate text and vision models if required.

## 18. Suggested Repository Structure

smart-nutrition-tracker/

- `SPEC.md`
- `README.md`
- `.gitignore`
- `client/`
  - `src/`
    - `components/`
    - `pages/`
    - `layouts/`
    - `services/`
    - `hooks/`
    - `utils/`
    - `styles/`
    - `App.jsx`
    - `main.jsx`
  - `package.json`
  - `.env.example`
- `server/`
  - `src/`
    - `config/`
    - `models/`
    - `routes/`
    - `controllers/`
    - `services/`
    - `middleware/`
    - `validators/`
    - `utils/`
    - `app.js`
    - `server.js`
  - `package.json`
  - `.env.example`
- `shared/`
  - `schemas/`
  - `types/`
- `tests/`

Adjust the file extensions consistently if TypeScript is selected.

Keep AI integration, nutrition calculations, allergen filtering, database access, and HTTP controllers in separate modules.

## 19. Testing Requirements

 Unit tests

- BMR calculation
- Daily energy estimation
- Macronutrient calculations
- Portion scaling
- Meal totals
- Remaining nutrition
- Activity energy estimation
- Allergy filtering
- Dietary preference filtering
- Date-range aggregation

 API integration tests

- Registration and login
- Unauthorized requests
- Profile validation
- Meal creation and editing
- Meal analysis errors
- Activity CRUD
- Dashboard aggregation
- Daily and weekly reports
- Account isolation
- Invalid image uploads

 AI integration tests

- Valid structured response
- Invalid JSON response
- Missing food items
- Uncertain image identification
- Unavailable model
- Invalid API key
- Rate limit and timeout
- Gemini response containing unsupported nutrition values
- Allergy-conflicting food suggestions

Use mocked AI responses for deterministic automated tests. Live Gemini tests may be optional and must not be required for every local test run.

 End-to-end tests
Verify that a registered user can:
0. Complete onboarding.

1. Set a nutrition goal.
2. Analyze a meal by text.
3. Analyze a meal by image.
4. Confirm and save a meal.
5. Log physical activity.
6. View updated nutrition totals.
7. Receive allergy-filtered recommendations.
8. View daily and weekly summaries.
9. Edit and delete their own records.

## 20. Acceptance Criteria

The project is considered ready for its first complete release when:

- [ ] Registration and login work.
- [ ] Profile data is validated and saved.
- [ ] Users under 18 cannot create a personalized adult nutrition profile.
- [ ] Nutrition targets are calculated by backend utilities.
- [ ] Text meal analysis works through Gemini.
- [ ] Image meal analysis works through a supported vision-capable model.
- [ ] Users can correct detected food and portion information.
- [ ] Nutrition totals use validated, consistent data.
- [ ] Meal records are saved in MongoDB.
- [ ] Activity records are saved in MongoDB.
- [ ] Calories burned are clearly identified as estimates.
- [ ] Remaining nutrition updates after confirmed meals.
- [ ] Remaining calorie calculations do not double-count activity.
- [ ] Allergy filtering is enforced by the backend.
- [ ] Dietary preferences are applied to recommendations.
- [ ] Food suggestions use current remaining nutrition.
- [ ] Daily reports use saved data.
- [ ] Weekly reports use the correct date range and timezone.
- [ ] AI-generated reports do not invent historical data.
- [ ] Dashboard charts reflect backend totals.
- [ ] User data is isolated by authenticated ownership.
- [ ] AI and database errors produce safe, understandable messages.
- [ ] The application works at desktop and mobile screen sizes.
- [ ] Automated tests cover critical calculation and allergy rules.
- [ ] The README explains installation, configuration, and startup.

## 21. Development Phases

 Phase 1: Project foundation
Set up the repository, React frontend, Express backend, MongoDB connection, configuration validation, and shared response conventions.

 Phase 2: Authentication and profiles
Implement registration, login, protected routes, profile editing, goals, preferences, and allergies.

 Phase 3: Nutrition calculation engine
Implement BMR, daily energy targets, macronutrient targets, portion calculations, activity estimates, and remaining-nutrition accounting.

 Phase 4: Food tracking
Implement text analysis, image uploads, Gemini integration, reference nutrition matching, editable results, and confirmed meal storage.

 Phase 5: Activity and allergy filtering
Implement activity logging, calorie estimates, restriction validation, and safe recommendation filtering.

 Phase 6: AI recommendations
Generate personalized candidate foods based on the remaining nutrition budget and the user's preferences.

 Phase 7: Dashboard and reports
Implement dashboard aggregation, daily reports, weekly reports, and charts.

 Phase 8: Security and testing
Complete authorization checks, input validation, upload restrictions, error handling, and automated tests.

 Phase 9: Finalization
Improve responsive design, accessibility, documentation, environment setup, and deployment readiness.

Do not mark a phase complete until its acceptance tests pass.

## 22. Non-Functional Requirements

- Maintainable and modular code.
- Predictable API response structures.
- Secure user-data handling.
- Consistent calculations across all pages.
- Clear separation between AI-generated content and verified data.
- Graceful handling of network and AI-provider failures.
- Configurable model names and runtime settings.
- Reasonable performance for ordinary personal use.
- Accessible, responsive user interface.
- Testable business logic independent of Gemini availability.

## 23. Health and Safety Boundaries

This application is a general wellness and educational tool, not a medical diagnostic or treatment system.

- Do not diagnose nutritional deficiencies or diseases.
- Do not guarantee weight-loss or weight-gain outcomes.
- Do not recommend extreme calorie restriction.
- Do not represent estimates as laboratory measurements.
- Encourage qualified professional guidance for medical conditions, pregnancy, eating disorders, or specialized dietary needs.
- Display allergy uncertainty clearly.
- Keep personalized targets within configurable safety rules.
- Allow users to correct inaccurate food identification and portion estimates.

## 24. Final Source-of-Truth Rules

These rules take priority over implementation assumptions made by the coding agent.

1. `SPEC.md` defines the intended product behavior.
2. Backend calculations are authoritative for nutrition totals and remaining targets.
3. MongoDB records are authoritative for saved meals, activities, and historical reports.
4. Gemini is an interpretation and recommendation service, not the database of record.
5. Allergy filtering must run independently of Gemini-generated suggestions.
6. The frontend must not invent nutrition values or calculate conflicting totals.
7. The same calculation method must be used across the dashboard and reports.
8. No API secret may be exposed to the browser.
9. No feature may be considered complete solely because its UI has been created.
10. If a requirement is ambiguous, choose the safest consistent implementation and document the decision.
11. If implementation would materially change a requirement, update this specification explicitly rather than silently changing behavior.
12. Every completed feature must have appropriate validation and tests.

End of specification
