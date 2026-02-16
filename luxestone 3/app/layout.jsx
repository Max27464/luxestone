import './globals.css'
import { CartProvider } from '../components/CartContext'

export const metadata = {
  title: 'LuxeStone | Moissanite Jewelry',
  description: 'Discover lab-created moissanite jewelry that outshines diamonds.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
