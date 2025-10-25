export type Product = { id: string; name: string; price: number; sku: string; image?: string; flavor?: string }
export type CartItem = Product & { quantity: number }
