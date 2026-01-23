'use client'

interface MenuCategory {
  id: string
  name: string
  description: string | null
  items: MenuItem[]
}

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  imageUrl: string | null
  isAvailable: boolean
  isVeg: boolean
}

interface MenuDisplayProps {
  categories: MenuCategory[]
  onAddToCart: (item: MenuItem) => void
}

export default function MenuDisplay({ categories, onAddToCart }: MenuDisplayProps) {
  return (
    <div className="space-y-8">
      {categories.map(category => (
        <div key={category.id} className="card">
          <h2 className="text-2xl font-bold text-cafe-gold mb-2">
            {category.name}
          </h2>
          {category.description && (
            <p className="text-cafe-light mb-4">{category.description}</p>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.items.map(item => (
              <div
                key={item.id}
                className={`border border-cafe-brown rounded-lg p-4 ${
                  !item.isAvailable ? 'opacity-50' : 'hover:border-cafe-gold'
                } transition-all`}
              >
                <div className="flex gap-4">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-24 h-24 bg-cafe-brown rounded-lg flex items-center justify-center">
                      <span className="text-4xl">
                        {item.isVeg ? '🥗' : '🍖'}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-cafe-cream text-lg">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs ${item.isVeg ? 'text-green-400' : 'text-red-400'}`}>
                            {item.isVeg ? 'VEG' : 'NON-VEG'}
                          </span>
                          {!item.isAvailable && (
                            <span className="text-xs text-red-400">Out of Stock</span>
                          )}
                        </div>
                      </div>
                      <span className="text-cafe-gold font-bold text-lg">
                        ₹{item.price.toFixed(2)}
                      </span>
                    </div>
                    
                    {item.description && (
                      <p className="text-sm text-cafe-light mb-3">
                        {item.description}
                      </p>
                    )}
                    
                    {item.isAvailable && (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="btn-primary text-sm py-1.5 px-4"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      {categories.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-cafe-light text-lg">No menu items available</p>
        </div>
      )}
    </div>
  )
}
