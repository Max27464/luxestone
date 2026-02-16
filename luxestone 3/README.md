# LuxeStone - Moissanite Jewelry Store

Beautiful e-commerce site with real Stripe payments.

## Quick Deploy (FREE)

### 1. Get Stripe Keys
- Go to https://dashboard.stripe.com
- Click Developers → API Keys
- Copy your `pk_test_...` and `sk_test_...` keys

### 2. Upload to GitHub
- Create new repo on github.com
- Upload all these files

### 3. Deploy on Vercel
- Go to vercel.com/new
- Import your GitHub repo
- Add Environment Variables:
  - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = pk_test_...
  - `STRIPE_SECRET_KEY` = sk_test_...
  - `NEXT_PUBLIC_BASE_URL` = https://your-site.vercel.app
- Click Deploy!

## Local Development

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Stripe keys
npm run dev
```

## Managing Products

Edit `lib/products.js` - prices are in cents ($299.99 = 29999)

## Discount Codes

- LUXE20 (20% off)
- SHINE10 (10% off)  
- FOREVER15 (15% off)
- SPARKLE25 (25% off)

Edit in `components/CartContext.jsx`

## Go Live

1. Complete Stripe verification
2. Get live keys (pk_live_..., sk_live_...)
3. Update Vercel environment variables
4. Redeploy
