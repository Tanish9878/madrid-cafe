import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@madridcafe.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

  const hashedPassword = await bcrypt.hash(adminPassword, 10)

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created:', admin.email)
  console.log('   Password:', adminPassword)

  // Create sample categories
  const categories = [
    { name: 'Veg', description: 'Vegetarian dishes', displayOrder: 1 },
    { name: 'Non-Veg', description: 'Non-vegetarian dishes', displayOrder: 2 },
    { name: 'Beverages', description: 'Drinks and beverages', displayOrder: 3 },
    { name: 'Combos', description: 'Combo meals', displayOrder: 4 },
  ]

  const createdCategories = []
  for (const cat of categories) {
    const category = await prisma.menuCategory.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    })
    createdCategories.push(category)
    console.log(`✅ Category created: ${category.name}`)
  }

  // Create sample menu items
  const menuItems = [
    {
      name: 'Paneer Tikka',
      description: 'Grilled cottage cheese with spices',
      price: 250,
      categoryName: 'Veg',
      isVeg: true,
      isAvailable: true,
    },
    {
      name: 'Chicken Biryani',
      description: 'Fragrant basmati rice with spiced chicken',
      price: 350,
      categoryName: 'Non-Veg',
      isVeg: false,
      isAvailable: true,
    },
    {
      name: 'Cold Coffee',
      description: 'Iced coffee with cream',
      price: 120,
      categoryName: 'Beverages',
      isVeg: true,
      isAvailable: true,
    },
    {
      name: 'Veg Combo',
      description: 'Dal, Rice, Roti, Sabzi',
      price: 180,
      categoryName: 'Combos',
      isVeg: true,
      isAvailable: true,
    },
  ]

  for (const item of menuItems) {
    const category = createdCategories.find(c => c.name === item.categoryName)
    if (category) {
      await prisma.menuItem.upsert({
        where: { name: item.name },
        update: {},
        create: {
          name: item.name,
          description: item.description,
          price: item.price,
          categoryId: category.id,
          isVeg: item.isVeg,
          isAvailable: item.isAvailable,
        },
      })
      console.log(`✅ Menu item created: ${item.name}`)
    }
  }

  // Create sample tables
  for (let i = 1; i <= 5; i++) {
    await prisma.table.upsert({
      where: { number: i },
      update: {},
      create: {
        number: i,
        isActive: true,
      },
    })
    console.log(`✅ Table created: Table ${i}`)
  }

  console.log('\n🎉 Seeding completed!')
  console.log('\n📝 Login credentials:')
  console.log(`   Email: ${adminEmail}`)
  console.log(`   Password: ${adminPassword}`)
  console.log('\n⚠️  Please change the default password after first login!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
