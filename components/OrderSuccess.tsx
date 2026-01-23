'use client'

interface OrderSuccessProps {
  orderId: string | null
  tableNumber: string | null
}

export default function OrderSuccess({ orderId, tableNumber }: OrderSuccessProps) {
  return (
    <div className="min-h-screen bg-cafe-dark flex items-center justify-center px-4">
      <div className="card max-w-md w-full text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-3xl font-bold text-cafe-gold mb-4">
          Order Placed Successfully!
        </h1>
        <p className="text-cafe-cream text-lg mb-2">
          Your order has been received.
        </p>
        {orderId && (
          <p className="text-cafe-light text-sm mb-6">
            Order ID: {orderId.slice(0, 8)}
          </p>
        )}
        {tableNumber && (
          <p className="text-cafe-light mb-6">
            Table: {tableNumber}
          </p>
        )}
        <p className="text-cafe-gold font-semibold">
          Please wait while we prepare your order.
        </p>
        <p className="text-cafe-light text-sm mt-4">
          Our staff will notify you when your order is ready.
        </p>
      </div>
    </div>
  )
}
