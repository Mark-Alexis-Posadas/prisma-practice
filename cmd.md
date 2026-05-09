# 🚀 Prisma + PostgreSQL + TypeScript Cheat Sheet

## ▶️ Run TypeScript File

```bash
npx tsx src/main.ts
```

````bash watch
npx tsx watch src/main.ts
---

# 🧱 Prisma Core Commands

## Generate Prisma Client

Ginagamit pagkatapos mag edit ng schema.

```bash
npx prisma generate
````

---

## Push Schema to Database

Quick sync ng Prisma models papunta sa database.

```bash
npx prisma db push
```

---

## Create Migration

Production-style database changes.

```bash
npx prisma migrate dev --name init
```

Example:

```bash
npx prisma migrate dev --name add_products
```

---

## Reset Database

Delete all tables + rerun migrations.

```bash
npx prisma migrate reset
```

---

## Open Prisma Studio (GUI)

Parang phpMyAdmin / MongoDB Compass.

```bash
npx prisma studio
```

---

# 📦 Package Commands

## Install Packages

```bash
npm install package-name
```

Example:

```bash
npm install express dotenv
```

---

## Install Dev Packages

```bash
npm install -D typescript tsx @types/node
```

---

## Remove Package

```bash
npm uninstall package-name
```

---

# 🐘 PostgreSQL Related

## Login to PostgreSQL

```bash
psql -U postgres
```

---

## List Databases

```sql
\l
```

---

## List Tables

```sql
\dt
```

---

## Exit PostgreSQL

```sql
\q
```

---

# 🧹 Windows Cleanup Commands

## Delete node_modules

```bash
rmdir /s /q node_modules
```

---

## Delete package-lock.json

```bash
del package-lock.json
```

---

# ⚡ Common Dev Commands

## Reinstall Dependencies

```bash
npm install
```

---

## Start Node App

```bash
node index.js
```

---

## Run TypeScript Directly

```bash
npx tsx src/main.ts
```

---

# 🔥 Super Common Prisma Workflow

## After Changing schema.prisma

```bash
npx prisma generate
npx prisma db push
```

---

# 🧠 Common Prisma CRUD Examples

## Create

```ts
await prisma.user.create({
  data: {
    email: "test@test.com",
    name: "Mark",
  },
});
```

---

## Get All

```ts
await prisma.user.findMany();
```

---

## Get One

```ts
await prisma.user.findUnique({
  where: {
    id: 1,
  },
});
```

---

## Update

```ts
await prisma.user.update({
  where: {
    id: 1,
  },
  data: {
    name: "Updated",
  },
});
```

---

## Delete

```ts
await prisma.user.delete({
  where: {
    id: 1,
  },
});
```

---

# 🧩 Prisma 7 Adapter Setup

## Install Required Packages

```bash
npm install @prisma/adapter-pg pg dotenv
```

---

## Example Prisma Client Setup

```ts
import "dotenv/config";

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});
```

---

# 📄 Example .env

```env
DATABASE_URL="postgresql://postgres:123456@localhost:5432/prisma_db"
```

---

# 🧱 Example schema.prisma

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
}

model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
}
```

---

# 💡 Most Important Commands to Memorize

```bash
npx tsx src/main.ts
npx prisma generate
npx prisma db push
npx prisma studio
npm install
```

Yan yung pinaka madalas mong gagamitin habang gumagawa ng backend projects gamit Prisma + PostgreSQL + TypeScript 🚀
