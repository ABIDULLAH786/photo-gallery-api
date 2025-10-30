photo-gallery-api/
│
├── src/
│   ├── config/
│   │   ├── data-source.ts       # TypeORM config
│   │   ├── s3Client.ts          # AWS S3 setup
│   │
│   ├── entities/
│   │   ├── User.ts
│   │   └── Photo.ts
│   │
│   ├── middleware/
│   │   └── authMiddleware.ts
│   │
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   └── photoRoutes.ts
│   │
│   ├── controllers/
│   │   ├── authController.ts
│   │   └── photoController.ts
│   │
│   ├── utils/
│   │   └── generateJWT.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── package.json
├── tsconfig.json
