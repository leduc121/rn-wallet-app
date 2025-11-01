# 💸 Full-Stack Wallet App

This is a full-stack personal finance tracker built with React Native (Expo) for the mobile app and a Node.js (Express) backend. It allows users to sign up, log in, and track their income and expenses.



## 🌟 Key Features

### 📱 Frontend (Mobile App)

* **User Authentication:** Secure sign-up and sign-in flows using **Clerk**.
* **Protected Routes:** Users are automatically redirected to the sign-in page if they are not authenticated.
* **Home Dashboard:**
    * Displays a welcome message for the user.
    * Shows a **Balance Card** with total balance, income, and expenses.
    * Lists all recent transactions.
    * Features **"Pull-to-refresh"** functionality to reload data.
* **Transaction Management:**
    * **Create Transactions:** A dedicated screen to add new transactions, including title, amount, type (Income/Expense), and category.
    * **Delete Transactions:** Users can delete transactions with a confirmation prompt.
* **Navigation:** Uses Expo Router for file-based routing and tab navigation.
* **Keyboard Handling:** Implements `KeyboardAwareScrollView` for a smooth UI when the keyboard is open.

### ☁️ Backend (Server)

* **RESTful API:** A robust API built with Express to manage transactions.
* **Database:** Uses **Neon** (Serverless Postgres) and automatically initializes the `transactions` table on startup.
* **Security:** Implements **Rate Limiting** using **Upstash** (Serverless Redis) to prevent spam and abuse.
* **Scheduled Jobs:** Includes a **Cron Job** that runs every 14 minutes to keep the free-tier server (e.g., on Render) "awake".

## 🛠️ Tech Stack

| Area | Technology |
| :--- | :--- |
| **Frontend** | React Native, Expo, Expo Router, Clerk, `react-native-keyboard-aware-scroll-view` |
| **Backend** | Node.js, Express.js |
| **Database** | Neon (Serverless Postgres) |
| **Security** | Upstash (Serverless Redis for Rate Limiting) |
| **Cron Jobs** | `node-cron` |

## ⚙️ API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check endpoint to verify the server is running. |
| `POST` | `/transactions` | Creates a new transaction. |
| `GET` | `/transactions/:userId` | Retrieves all transactions for a specific user. |
| `GET` | `/transactions/summary/:userId` | Gets the financial summary (balance, income, expenses) for a user. |
| `DELETE` | `/transactions/:id` | Deletes a transaction by its unique ID. |

## 🚀 Getting Started & Setup

Follow these instructions to get both the backend and frontend running locally.

### 1. Backend Setup (`be/` folder)

The backend server powers the API and connects to the database.

1.  **Navigate to the backend folder:**
    ```bash
    cd be
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create your environment file:**
    Create a file named `.env` in the `be/` root directory and add the following variables.

    ```env
    # Get this from your Neon database project
    DATABASE_URL="postgres://..."

    # Get these from your Upstash Redis database
    UPSTASH_REDIS_REST_URL="https://..."
    UPSTASH_REDIS_REST_TOKEN="Your-Upstash-Token"

    # Port to run the server on
    PORT=5001

    # The public URL of your deployed backend (for the cron job)
    API_URL="[https://your-api-url.onrender.com/api/health](https://your-api-url.onrender.com/api/health)"
    ```

4.  **Run the server:**
    ```bash
    npm run dev
    ```
    The server should now be running on `http://localhost:5001`.

### 2. Frontend Setup (`mobile/` folder)

The mobile app is the user interface built with Expo.

1.  **Navigate to the frontend folder:**
    ```bash
    cd mobile
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create your environment file:**
    Create a file named `.env` in the `mobile/` root directory and add your Clerk Publishable Key.

    ```env
    # Get this from your Clerk dashboard
    EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
    ```

4.  **Set the API URL:**
    The app needs to know where your backend is running. Open `mobile/constants/api.js` (you may need to create this file) and set the `API_URL`.

    *File: `mobile/constants/api.js`*
    ```javascript
    // For local development
    export const API_URL = "http://YOUR_COMPUTER_IP_ADDRESS:5001/api";
    
    // For production (after deploying the backend)
    // export const API_URL = "[https://your-api-url.onrender.com/api](https://your-api-url.onrender.com/api)";
    ```
    *Note: Do not use `localhost` if testing on a physical device. Use your computer's local network IP address.*

5.  **Run the app:**
    ```bash
    npx expo start
    ```
    Scan the QR code with the **Expo Go** app on your phone to run the application.
