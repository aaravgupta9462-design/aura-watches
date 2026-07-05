# AuraWatches Database Connection Guide

Currently, your local database connection to `mongodb://localhost:27017` is failing because MongoDB is either not installed or not running on your local machine. Because of this, the application is automatically running in **Demo Mode** using secure local mock fallbacks.

To connect a live database, follow one of the two methods below.

---

## Method 1: Using MongoDB Atlas (Recommended - Cloud Hosting)

MongoDB Atlas is a free, cloud-hosted MongoDB service that does not require installing anything on your local computer.

### Step 1: Create a Database Cluster
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up for a free account.
2. Create a new project and build a database deployment (choose the **M0 Free Shared Tier**).
3. Set up a database user with a username and password (e.g., username `admin` and password `yourpassword`). Make sure to write this password down.
4. Under **Network Access**, add `0.0.0.0/0` to allow connections from anywhere (or add your current IP address).

### Step 2: Get your Connection String
1. Click the **Connect** button on your Database Deployment screen.
2. Select **Drivers** (Node.js).
3. Copy the provided connection string. It will look like this:
   ```text
   mongodb+srv://admin:<password>@cluster0.xxxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<password>` with the database user password you created in Step 1.

### Step 3: Configure Environment Variables
Create a file named `.env.local` inside the `frontend` folder and paste your connection string:

**File**: `d:/Website Software/frontend/.env.local`
```env
MONGODB_URI=mongodb+srv://admin:yourpassword@cluster0.xxxxxx.mongodb.net/aurawatches?retryWrites=true&w=majority
JWT_SECRET=supersecretjwtkeyforaurawatches123!
```

Also, update the backend `.env` file with the same connection string:

**File**: `d:/Website Software/backend/.env`
```env
PORT=5001
MONGODB_URI=mongodb+srv://admin:yourpassword@cluster0.xxxxxx.mongodb.net/aurawatches?retryWrites=true&w=majority
JWT_SECRET=supersecretjwtkeyforaurawatches123!
```

---

## Method 2: Running MongoDB Locally

If you prefer to run MongoDB directly on your Windows system:

### Step 1: Download & Install MongoDB Community Server
1. Download the installer from the [MongoDB Community Download Center](https://www.mongodb.com/try/download/community).
2. Choose **Windows** and download the `.msi` package.
3. Run the installer and choose the **Complete** setup. Make sure the checkbox **"Install MongoDB as a Service"** is checked.
4. Optionally install **MongoDB Compass** (a graphical user interface to view your database tables/documents).

### Step 2: Verify it is Running
1. Open Windows Command Prompt or PowerShell as Administrator and run:
   ```powershell
   net start MongoDB
   ```
2. Open your browser and navigate to `http://localhost:27017`. You should see a message saying:
   `"It looks like you are trying to access MongoDB over HTTP on the native driver port."`

### Step 3: Configure Environment Variables
Since the code has a default fallback to localhost, it will automatically connect. However, it is best practice to configure your `.env` files:

**File**: `d:/Website Software/frontend/.env.local`
```env
MONGODB_URI=mongodb://localhost:27017/aurawatches
JWT_SECRET=supersecretjwtkeyforaurawatches123!
```

**File**: `d:/Website Software/backend/.env`
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/aurawatches
JWT_SECRET=supersecretjwtkeyforaurawatches123!
```

---

## Verification: How to Check if Database is Connected
After configuring your `.env` files, restart your Next.js development server.
You will see the top **Demo Mode Bar** disappear, indicating that your application is communicating with your live database instances successfully!
