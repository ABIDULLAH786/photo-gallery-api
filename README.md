
# 📘 Photo Gallery API

### 🖥️ Overview

**Photo Gallery API** is a Node.js + Express + TypeScript application that provides secure user authentication and file upload functionality.
Uploaded photos are stored on **AWS S3**, and the file metadata (like URL, owner, timestamps) is stored in a **MySQL (local)** or **PostgreSQL (AWS RDS)** database using **TypeORM**.

---

### ⚙️ Tech Stack

* **Backend Framework:** Express.js + TypeScript
* **ORM:** TypeORM
* **Database:** MySQL (local) / PostgreSQL (RDS on AWS)
* **Storage:** AWS S3 (for file uploads)
* **Authentication:** JWT-based
* **Environment Management:** dotenv
* **Dev Tools:** ts-node, nodemon

---

### 📂 Project Structure

```
src/
├── config/
│   └── data-source.ts          # Database connection
├── controllers/
│   ├── userController.ts
│   └── photoController.ts
├── entities/
│   ├── User.ts
│   └── Photo.ts
├── routes/
│   ├── userRoutes.ts
│   └── photoRoutes.ts
├── middlewares/
│   └── authMiddleware.ts       # JWT verification
├── utils/
│   └── s3.ts                   # AWS S3 upload helper (upcoming)
├── server.ts                   # Entry point
└── app.ts                      # Express app config
```

---

### 🚀 Getting Started

#### 1️⃣ Clone and install dependencies

```bash
git clone https://github.com/<your-username>/photo-gallery-api.git
cd photo-gallery-api
npm install
```

#### 2️⃣ Configure Environment Variables

Create a `.env` file in the root:

```env
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=your_password
DB_NAME=photo_gallery_db

# JWT
JWT_SECRET=supersecretkey

# AWS (for later)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your_bucket_name
```

---

### 🧩 Run the Project

#### Development

```bash
npm run dev
```

#### Build

```bash
npm run build
```

#### Production

```bash
npm start
```

---

## 🧠 API Documentation

---

### 👤 **User Routes**

| Method   | Endpoint            | Auth  | Description                |
| -------- | ------------------- | ----- | -------------------------- |
| `POST`    | `/api/auth/register`     | ❌ No  | Regiter User and return the token    |
| `POST` | `/api/auth/login`     | ❌ No | Login user account    |

#### 1️⃣ Example: `GET /api/auth/register`

**Request:**
```javascript
POST /api/auth/register
```

**Body**

```json
{
    "name": "Abid Ullah",
    "email": "abid@example.com",
    "password": "testing123"
}
```

**Response (201):**

```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzYxOTAyMDgxLCJleHAiOjE3NjI1MDY4ODF9.Zis8V69To-1FeTxA74WTC7hXPdHHAnoDiDBJJ5ONW54",
    "message":"User Registered Successfully"
}
```
**Error (400)**

1. Is user email already in the system:

    ```json
    {
        "message": "User already exists"
    }
    ```


---

#### 2️⃣ Example: `GET /api/auth/login`

**Request:**
```javascript
POST /api/auth/login
```

**Body**
```
{
    "email": "abid@example.com",
    "password": "testing123"
}
```

**Response (200):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzYxOTAzMjE0LCJleHAiOjE3NjI1MDgwMTR9.6Zh8eAYuwZALEU1pt8oBeGzKXnDGQtQeRFS7OLB-Y3o",
    "user": {
        "id": 1,
        "name": "Abid Ullah",
        "email": "abid@example.com",
        "password": "$2b$10$QFCgVVJrUYa5e60A/TXa1O/Bn6GQe15nBnDNbhJTLMEZpyLI5YYAK",
        "createdAt": "2025-10-31T09:14:41.475Z"
    }
}
```

**Error (400):**

```json
{
    "message": "Invalid credentials"
}
```

---


### 👤 **User Routes**

| Method   | Endpoint            | Auth  | Description                |
| -------- | ------------------- | ----- | -------------------------- |
| `GET`    | `/api/user/profile` | ✅ Yes | Get logged-in user profile |
| `GET`    | `/api/user/:id`     | ❌ No  | Get a public user by ID    |
| `DELETE` | `/api/user/:id`     | ✅ Yes | Delete own user account    |

#### 1️⃣ Example: `GET /api/user/profile`

**Headers**

```json
Authorization: Bearer <JWT_TOKEN>
```

**Request:**
```
GET /api/user/profile
```

**Response (200):**

```json
{
  "id": 1,
  "name": "Abid Ullah",
  "email": "abid@example.com",
  "createdAt": "2025-10-29T09:12:32.000Z"
}
```

**Error (401)**
```json
{
    "message": "Invalid token"
}
```

---

#### 2️⃣ Example: `GET /api/user/:id`

**Request:**
```
GET /api/user/1
```

**Response (200):**

```json
{
    "id": 1,
    "name": "Abid Ullah",
    "email": "abid@example.com",
    "createdAt": "2025-10-31T09:14:41.475Z"
}
```

**Error (404):**

```json
{
    "message": "User not found"
}
```

---


#### 2️⃣ Example: `GET /api/user/:id`

**Request:**
```
GET /api/user/1
```

**Response (200):**

```json
{
    "id": 1,
    "name": "Abid Ullah",
    "email": "abid@example.com",
    "createdAt": "2025-10-31T09:14:41.475Z"
}
```

**Error (404):**

```json
{
    "message": "User not found"
}
```

**Error (401):**

```json
{
    "message": "Invalid Token"
}
```

**Error (401):**
```json
{
    "message": "No token provided"
}
---

#### 3️⃣ Example: `DELETE /api/user/:id`

**Headers**

```json
Authorization: Bearer <JWT_TOKEN>
```

**Response (200):**

```json
{
  "message": "User deleted successfully"
}
```

**Error (404)**
```json
{
    "message": "User not found"
}
```
---

### 🖼️ **Photo Routes**

| Method   | Endpoint             | Auth  | Description                            |
| -------- | -------------------- | ----- | -------------------------------------- |
| `POST`   | `/api/photos/upload` | ✅ Yes | Upload photo to S3 and store URL in DB |
| `GET`    | `/api/photos`        | ✅ Yes | List all uploaded photos by user       |
| `GET`    | `/api/photos/:id`    | ✅ Yes | Get a specific photo details           |
| `DELETE` | `/api/photos/:id`    | ✅ Yes | Delete a photo from S3 and DB          |

#### 1️⃣ Example: `POST /api/photos/upload`

**Headers**

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: multipart/form-data
```

**Body**

```
file: <image_file>
```

**Response (201):**

```json
{
  "message": "Photo uploaded successfully",
  "photo": {
    "id": 12,
    "url": "https://your-bucket.s3.amazonaws.com/photo123.jpg",
    "userId": 1,
    "createdAt": "2025-10-29T09:30:00Z"
  }
}
```

---

### 🪣 AWS S3 Setup (for later)

In `src/utils/s3.ts`, configure AWS SDK for file uploads:

```ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

export const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});
```

---

### 📄 License

This project is open-source and available under the **MIT License**.

---

### 👨‍💻 Author

**Abid Ullah**
Full Stack Developer (MERN / Node.js)
📧 [abidullah.se@gmail.com](mailto:abidullah.se@gmail.com)
🔗 [Portfolio](https://abidullah.vercel.app) | [GitHub](https://github.com/abidullah786)

---

Would you like me to make this README dynamic — i.e., with **example `.env.example`**, **Postman collection link**, and **setup commands for AWS RDS + S3** added for later deployment?
