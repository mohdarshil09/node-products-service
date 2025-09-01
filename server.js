import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Hardcoded products
const products = [
  { id: 1, name: 'Bottle', price: 250 },
  { id: 2, name: 'Bag', price: 500 },
  { id: 3, name: 'Notebook', price: 120 }
];

// GET /products -> list all products
app.get('/products', (req, res) => {
  res.json(products);
});

// POST /cart -> { productId, quantity } -> returns total price
app.post('/cart', (req, res) => {
  const { productId, quantity } = req.body || {};
  if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
    return res.status(400).json({ error: 'productId and positive integer quantity are required' });
  }
  const product = products.find(p => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const total = product.price * quantity;
  res.json({ product, quantity, total });
});

// Health check
app.get('/', (req, res) => res.send('OK'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
