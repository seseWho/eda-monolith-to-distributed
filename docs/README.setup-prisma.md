# Prisma Installation and Configuration Guide

This guide walks you through installing and configuring Prisma ORM for your Node.js/TypeScript project.

## 📦 What is Prisma?

Prisma is a next-generation ORM (Object-Relational Mapping) that provides:
- Type-safe database access
- Auto-generated query builder
- Database migrations
- Intuitive data modeling
- Support for multiple databases (PostgreSQL, MySQL, SQLite, MongoDB, etc.)

## 🚀 Installation Steps

### Step 1: Install Prisma Dependencies

Install Prisma CLI as a development dependency and the Prisma Client:

```bash
npm install --save-dev prisma
npm install @prisma/client
```

**What these packages do:**
- `prisma`: CLI tool for database migrations, schema management, and code generation
- `@prisma/client`: Auto-generated database client for type-safe queries

### Step 2: Install TypeScript Type Definitions

Install Node.js type definitions to resolve TypeScript compilation issues:

```bash
npm install --save-dev @types/node
```

### Step 3: Initialize Prisma

Initialize Prisma in your project:

```bash
npx prisma init
```

This command creates:
- `prisma/schema.prisma`: Your database schema file
- `.env`: Environment variables file (including DATABASE_URL)

## 📝 Configuration

### 1. Configure Database Connection

Edit the `.env` file to set your database connection string:

**For PostgreSQL:**
```env
DATABASE_URL="postgresql://username:password@localhost:5432/mydb?schema=public"
```

**For MySQL:**
```env
DATABASE_URL="mysql://username:password@localhost:3306/mydb"
```

**For SQLite (development):**
```env
DATABASE_URL="file:./dev.db"
```

**For MongoDB:**
```env
DATABASE_URL="mongodb://username:password@localhost:27017/mydb"
```

### 2. Define Your Schema

Edit `prisma/schema.prisma` to define your data models. Here's an example:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"  // Change to your database: mysql, sqlite, mongodb
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  orders    Order[]
}

model Order {
  id        Int      @id @default(autoincrement())
  userId    Int
  status    String
  total     Float
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
  payments  Payment[]
}

model Payment {
  id        Int      @id @default(autoincrement())
  orderId   Int
  amount    Float
  status    String
  createdAt DateTime @default(now())
  order     Order    @relation(fields: [orderId], references: [id])
}
```

### 3. Create Prisma Client Instance

Create a file `src/db/prisma.ts` to initialize the Prisma Client:

```typescript
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
```

**Why this pattern?**
- Prevents multiple Prisma Client instances in development (hot-reload)
- Optimizes connection pooling
- Follows best practices for Next.js and Node.js applications

## 🔄 Database Migrations

### Create Your First Migration

After defining your schema, create and apply a migration:

```bash
npx prisma migrate dev --name init
```

This command:
1. Creates a SQL migration file in `prisma/migrations/`
2. Applies the migration to your database
3. Generates the Prisma Client with updated types

### Other Migration Commands

```bash
# Apply pending migrations in production
npx prisma migrate deploy

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Create migration without applying
npx prisma migrate dev --create-only
```

## 🎨 Generate Prisma Client

Whenever you change your schema, regenerate the Prisma Client:

```bash
npx prisma generate
```

**Note:** This happens automatically when you run `prisma migrate dev`

## 🔍 Prisma Studio (Database GUI)

Prisma includes a visual database browser:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View and edit data
- Browse relationships
- Test queries

## 💡 Using Prisma in Your Code

### Basic Queries

```typescript
import { prisma } from './db/prisma';

// Create a new user
const user = await prisma.user.create({
  data: {
    email: 'user@example.com',
    name: 'John Doe',
  },
});

// Find all users
const users = await prisma.user.findMany();

// Find user by email
const user = await prisma.user.findUnique({
  where: { email: 'user@example.com' },
});

// Update user
const updatedUser = await prisma.user.update({
  where: { id: 1 },
  data: { name: 'Jane Doe' },
});

// Delete user
await prisma.user.delete({
  where: { id: 1 },
});
```

### Queries with Relations

```typescript
// Create order with user relation
const order = await prisma.order.create({
  data: {
    status: 'pending',
    total: 99.99,
    user: {
      connect: { id: 1 }, // Connect to existing user
    },
  },
});

// Find orders with user data
const ordersWithUsers = await prisma.order.findMany({
  include: {
    user: true,
    payments: true,
  },
});

// Nested create
const userWithOrder = await prisma.user.create({
  data: {
    email: 'new@example.com',
    name: 'New User',
    orders: {
      create: {
        status: 'pending',
        total: 149.99,
      },
    },
  },
  include: {
    orders: true,
  },
});
```

## 🤖 How AI Can Help with Prisma

AI can significantly speed up Prisma development:

### 1. Schema Generation
- Ask AI to convert existing database schemas to Prisma format
- Generate models based on requirements
- Suggest optimal relationships and indexes

### 2. Query Building
- Generate complex Prisma queries from natural language
- Optimize query performance
- Suggest appropriate query methods (findMany, findFirst, etc.)

### 3. Migration Strategies
- Help plan data migrations
- Generate seed data scripts
- Suggest rollback strategies

### 4. TypeScript Integration
- Generate types for API responses
- Create DTOs (Data Transfer Objects)
- Build validation schemas (Zod, Yup)

### Example AI Prompts:
- "Generate a Prisma schema for an e-commerce system with products, orders, and users"
- "Create a query to find all orders with payments where status is 'pending'"
- "Write a seed script to populate the database with test data"
- "How can I optimize this Prisma query for better performance?"

## 🛠️ Troubleshooting

### Issue: Cannot find name 'process'
```bash
npm install --save-dev @types/node
```

### Issue: Client is not generated
```bash
npx prisma generate
```

### Issue: Migration fails
```bash
# Check your database connection
npx prisma db pull  # Introspect existing database

# Reset and try again
npx prisma migrate reset
```

### Issue: Type errors after schema change
```bash
# Always regenerate after schema changes
npx prisma generate
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [Prisma Client API](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)
- [Prisma Examples](https://github.com/prisma/prisma-examples)

## ✅ Checklist

- [ ] Install `prisma` and `@prisma/client`
- [ ] Install `@types/node`
- [ ] Run `npx prisma init`
- [ ] Configure `DATABASE_URL` in `.env`
- [ ] Define your schema in `prisma/schema.prisma`
- [ ] Create Prisma client instance in `src/db/prisma.ts`
- [ ] Run `npx prisma migrate dev --name init`
- [ ] Test connection with `npx prisma studio`
- [ ] Import and use `prisma` in your application

## 🎯 Next Steps

After setting up Prisma:
1. Define your complete data models based on domain requirements
2. Create seed data for development
3. Implement service layer using Prisma Client
4. Set up event handlers for data changes
5. Begin extracting modules into microservices

Return to [Main Migration Guide](../README.md) to continue the migration process.
