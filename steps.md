# 🚀 Prisma Workflow (After Adding or Updating Schema)

Ito ang step-by-step guide na susundin mo EVERY TIME magbabago ka ng `schema.prisma`.

---

# 🧱 STEP 1: Edit Schema

Halimbawa nag-add ka ng model:

```prisma
model Product {
  id          Int     @id @default(autoincrement())
  name        String
  price       Float
  description String?
  createdAt   DateTime @default(now())
}
```

---

# ⚡ STEP 2: Generate Prisma Client

Ito ang nag-uupdate ng TypeScript types at Prisma client mo.

```bash
npx prisma generate
```

---

# 🗄️ STEP 3: Sync Database

Para ma-update yung actual database tables.

```bash
npx prisma db push
```

---

# 🔥 ALT OPTION (Production Style)

Kung production-ready migrations ang gusto mo:

```bash
npx prisma migrate dev --name your_migration_name
```

Example:

```bash
npx prisma migrate dev --name add_product_model
```

---

# 🧪 STEP 4: Check Database (Optional)

Open Prisma Studio (GUI):

```bash
npx prisma studio
```

---

# 🚀 STEP 5: Run Your App

Kung TypeScript + tsx:

```bash
npx tsx src/main.ts
```

Kung Node:

```bash
node index.js
```

---

# 🧠 GOLDEN RULE (IMPORTANT)

👉 Every time mag-change ka ng schema:

```bash
npx prisma generate
npx prisma db push
```

OR kung migrations gamit mo:

```bash
npx prisma migrate dev
```

---

# ❌ COMMON MISTAKE

- Nag-add ka model pero hindi nag `generate`
- Kaya lalabas:

  ```
  Property 'product' does not exist on PrismaClient
  ```

---

# 💡 SIMPLE MENTAL MODEL

- schema.prisma = blueprint 🧱
- generate = update Prisma code 🔧
- db push/migrate = update database 🗄️
- tsx run = execute app 🚀

---

# 🔥 QUICK WORKFLOW SUMMARY

```bash
1. edit schema
2. npx prisma generate
3. npx prisma db push
4. npx tsx src/main.ts
```

---

Done ✔ — ito na yung standard workflow mo sa Prisma dev setup 🚀
