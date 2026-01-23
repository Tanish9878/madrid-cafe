# Quick Start Guide

Get Madrid Cafe up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Database

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE madrid_cafe;
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and update:
   - `DATABASE_URL` with your PostgreSQL connection string
   - `JWT_SECRET` with a random string (use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `NEXT_PUBLIC_BASE_URL` (keep as `http://localhost:3000` for local dev)

## Step 3: Initialize Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed initial data (admin user, sample menu, tables)
npm run db:seed
```

## Step 4: Start Development Server

```bash
npm run dev
```

## Step 5: Access the Application

- **Admin Dashboard**: http://localhost:3000/admin
  - Email: `admin@madridcafe.com`
  - Password: `admin123` (or what you set in `.env`)

- **Guest Menu**: http://localhost:3000/menu?table=1&guest=true

## Next Steps

1. **Login to Admin Dashboard**
2. **Create Menu Items**: Go to Menu tab → Add items
3. **Create Tables**: Go to Tables tab → Add tables → Generate QR codes
4. **Test Order Flow**: Scan/visit QR URL → Add items → Place order
5. **Manage Orders**: View orders in Orders tab → Update statuses

## Production Deployment

1. Set up production PostgreSQL database
2. Update environment variables
3. Deploy to Vercel (or your preferred platform)
4. Run migrations: `npx prisma migrate deploy`
5. Seed admin user if needed

## Troubleshooting

**Database connection error?**
- Check `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Verify database exists

**Can't login?**
- Run seed script: `npm run db:seed`
- Check admin user exists in database
- Verify `JWT_SECRET` is set

**QR codes not working?**
- Check `NEXT_PUBLIC_BASE_URL` matches your domain
- Ensure table exists and is active

---

That's it! You're ready to go! 🚀
