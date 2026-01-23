# Madrid Cafe - QR-Based Ordering System

A complete, production-ready restaurant web application for Madrid Cafe, Vadodara. Features a QR-based guest ordering system and a comprehensive admin management dashboard.

## 🚀 Features

### Guest Flow (QR-Based)
- **No Login Required**: Guests scan QR codes on tables to access the menu
- **Categorized Menu**: Browse items by categories (Veg, Non-Veg, Beverages, Combos)
- **Shopping Cart**: Add items, adjust quantities, add cooking instructions
- **Order Placement**: Simple one-click order submission
- **Mobile-First Design**: Optimized for smartphone users

### Admin Dashboard
- **Secure Authentication**: JWT-based admin login
- **Live Order Management**: Real-time order tracking with status updates
- **Menu Management**: Full CRUD operations for menu items and categories
- **Table Management**: Add/remove tables and generate QR codes
- **Analytics Dashboard**: Revenue tracking, order statistics, and popular items

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens
- **QR Generation**: qrcode library
- **Deployment Ready**: Vercel-compatible architecture

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database (local or cloud)
- Git

## 🔧 Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd madrid-cafe
npm install
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE madrid_cafe;
```

### 3. Environment Variables

Copy `.env.example` to `.env` and update with your values:

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/madrid_cafe?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

**Important**: Generate a strong random string for `JWT_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Database Migration

Generate Prisma client and push schema to database:

```bash
npm run db:generate
npm run db:push
```

### 5. Seed Initial Admin User

Create an admin user (run this once):

```bash
npm run db:seed
```

Or manually create via Prisma Studio:
```bash
npm run db:studio
```

Then create a user with:
- Email: `admin@madridcafe.com` (or your preferred email)
- Password: (will be hashed - use the seed script or create manually)
- Role: `ADMIN`

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
madrid-cafe/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── menu/         # Menu CRUD operations
│   │   ├── orders/       # Order management
│   │   ├── tables/       # Table management
│   │   └── analytics/     # Analytics endpoints
│   ├── admin/            # Admin pages
│   │   └── dashboard/    # Admin dashboard
│   ├── menu/             # Guest menu page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx         # Home page (redirects to admin)
│   └── globals.css      # Global styles
├── components/
│   ├── admin/           # Admin components
│   │   ├── OrdersPanel.tsx
│   │   ├── MenuManagement.tsx
│   │   ├── TableManagement.tsx
│   │   └── AnalyticsPanel.tsx
│   ├── MenuDisplay.tsx  # Menu display component
│   ├── Cart.tsx         # Shopping cart
│   ├── OrderSuccess.tsx # Order confirmation
│   └── LoginForm.tsx    # Admin login form
├── lib/
│   ├── prisma.ts        # Prisma client
│   ├── services/
│   │   └── qr.ts        # QR code generation
│   └── utils/
│       ├── auth.ts      # Auth utilities
│       └── jwt.ts       # JWT handling
├── prisma/
│   └── schema.prisma    # Database schema
└── README.md
```

## 🗄️ Database Schema

- **User**: Admin users
- **Table**: Restaurant tables with QR codes
- **MenuCategory**: Menu categories (Veg, Non-Veg, etc.)
- **MenuItem**: Individual menu items
- **Order**: Customer orders
- **OrderItem**: Items within an order
- **GuestSession**: Temporary guest sessions (for future use)

## 🔐 Default Admin Credentials

After seeding, use:
- **Email**: `admin@madridcafe.com`
- **Password**: (set during seed - check seed script)

**Change these immediately in production!**

## 📱 Usage Guide

### For Guests

1. Scan the QR code on your table
2. Browse the menu by categories
3. Add items to cart
4. Adjust quantities and add notes
5. Place order
6. Wait for confirmation

### For Admins

1. Navigate to `/admin`
2. Login with admin credentials
3. **Orders Tab**: View and update order statuses
4. **Menu Tab**: Add/edit/delete menu items and categories
5. **Tables Tab**: Manage tables and generate QR codes
6. **Analytics Tab**: View daily revenue and statistics

## 🚢 Deployment

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_BASE_URL` (your Vercel URL)
4. Run database migrations:
   ```bash
   npx prisma migrate deploy
   ```
5. Seed admin user (if needed)

### Database Options

- **Vercel Postgres**: Integrated with Vercel
- **Supabase**: Free tier available
- **Railway**: Easy PostgreSQL hosting
- **Neon**: Serverless Postgres

## 🔒 Security Notes

- JWT tokens are httpOnly cookies
- Passwords are hashed with bcrypt
- Admin routes are protected
- Input validation on all endpoints
- SQL injection protection via Prisma

## 🧪 Testing

Test the application:

1. **Guest Flow**:
   - Create a table in admin
   - Generate QR code
   - Scan/visit menu URL
   - Place an order

2. **Admin Flow**:
   - Login to admin dashboard
   - Create menu items
   - View incoming orders
   - Update order statuses

## 📝 API Endpoints

### Public Endpoints
- `GET /api/menu` - Get menu with categories
- `POST /api/orders` - Create new order

### Protected Endpoints (Admin)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout
- `GET /api/orders` - Get all orders
- `PATCH /api/orders/[id]` - Update order status
- `POST /api/menu/items` - Create menu item
- `PUT /api/menu/items/[id]` - Update menu item
- `DELETE /api/menu/items/[id]` - Delete menu item
- `POST /api/menu/categories` - Create category
- `GET /api/tables` - Get all tables
- `POST /api/tables` - Create table
- `GET /api/tables/[id]/qr` - Generate QR code
- `GET /api/analytics` - Get analytics data

## 🐛 Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check database exists

### Authentication Issues
- Clear cookies and try again
- Verify `JWT_SECRET` is set
- Check admin user exists in database

### QR Code Not Working
- Verify `NEXT_PUBLIC_BASE_URL` matches your domain
- Check table number is valid
- Ensure table is active

## 📄 License

This project is proprietary software for Madrid Cafe, Vadodara.

## 👥 Support

For issues or questions, contact the development team.

---

**Built with ❤️ for Madrid Cafe, Vadodara**
