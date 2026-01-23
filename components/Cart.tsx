'use client'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  notes: string
  isVeg: boolean
}

interface CartProps {
  cart: CartItem[]
  onUpdateQuantity: (itemId: string, delta: number) => void
  onUpdateNotes: (itemId: string, notes: string) => void
  onRemove: (itemId: string) => void
  onPlaceOrder: () => void
  tableNumber: string | null
}

export default function Cart({
  cart,
  onUpdateQuantity,
  onUpdateNotes,
  onRemove,
  onPlaceOrder,
  tableNumber,
}: CartProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="sticky top-20">
      <div className="card">
        <h2 className="text-2xl font-bold text-cafe-gold mb-4">Your Order</h2>
        
        {cart.length === 0 ? (
          <p className="text-cafe-light text-center py-8">
            Your cart is empty
          </p>
        ) : (
          <>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="border border-cafe-brown rounded-lg p-3"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-cafe-cream">
                          {item.name}
                        </h4>
                        <span className={`text-xs ${item.isVeg ? 'text-green-400' : 'text-red-400'}`}>
                          {item.isVeg ? 'VEG' : 'NON-VEG'}
                        </span>
                      </div>
                      <p className="text-cafe-gold font-semibold">
                        ₹{item.price.toFixed(2)} × {item.quantity} = ₹
                        {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-red-400 hover:text-red-300 ml-2"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full bg-cafe-brown text-cafe-cream hover:bg-opacity-80"
                    >
                      −
                    </button>
                    <span className="text-cafe-cream font-semibold w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-full bg-cafe-brown text-cafe-cream hover:bg-opacity-80"
                    >
                      +
                    </button>
                  </div>
                  
                  <input
                    type="text"
                    placeholder="Cooking instructions (optional)"
                    value={item.notes}
                    onChange={e => onUpdateNotes(item.id, e.target.value)}
                    className="input-field text-sm mt-2"
                  />
                </div>
              ))}
            </div>
            
            <div className="border-t border-cafe-brown pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-cafe-cream">Total:</span>
                <span className="text-2xl font-bold text-cafe-gold">
                  ₹{total.toFixed(2)}
                </span>
              </div>
              
              <button
                onClick={onPlaceOrder}
                disabled={cart.length === 0 || !tableNumber}
                className="btn-primary w-full"
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
