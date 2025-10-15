import { Hono } from "hono";
import type { Env } from './core-utils';
import { ProductEntity, CartEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import { Product } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Force seed data on startup to ensure data is always fresh.
  app.use('/api/*', async (c, next) => {
    if (ProductEntity.seedData) {
      // This is a more forceful seeding that overwrites existing data,
      // ensuring the DO has the latest from mock-data.ts on each deploy.
      // This resolves issues with stale data, like broken image URLs.
      await Promise.all(
        ProductEntity.seedData.map(product => ProductEntity.create(c.env, product))
      );
    }
    await next();
  });
  // --- PRODUCT ROUTES ---
  // GET all products
  app.get('/api/products', async (c) => {
    const page = await ProductEntity.list(c.env, null, 100); // Fetch up to 100 products
    return ok(c, page.items);
  });
  // GET a single product by ID
  app.get('/api/products/:id', async (c) => {
    const { id } = c.req.param();
    if (!id) {
      return bad(c, 'Product ID is required');
    }
    const productInstance = new ProductEntity(c.env, id);
    if (!await productInstance.exists()) {
      return notFound(c, 'Product not found');
    }
    const product = await productInstance.getState();
    return ok(c, product);
  });
  // --- CART ROUTES ---
  // GET cart for a session
  app.get('/api/cart/:sessionId', async (c) => {
    const { sessionId } = c.req.param();
    const cart = new CartEntity(c.env, sessionId);
    const items = await cart.getItems();
    return ok(c, items);
  });
  // ADD item to cart
  app.post('/api/cart/:sessionId', async (c) => {
    const { sessionId } = c.req.param();
    const product = await c.req.json<Product>();
    if (!product || !product.id) {
      return bad(c, 'Product data is required');
    }
    const cart = new CartEntity(c.env, sessionId);
    const newState = await cart.addItem(product);
    return ok(c, newState.items);
  });
  // UPDATE item quantity in cart
  app.put('/api/cart/:sessionId/:productId', async (c) => {
    const { sessionId, productId } = c.req.param();
    const { quantity } = await c.req.json<{ quantity: number }>();
    if (typeof quantity !== 'number') {
      return bad(c, 'Quantity is required and must be a number');
    }
    const cart = new CartEntity(c.env, sessionId);
    const newState = await cart.updateItemQuantity(productId, quantity);
    return ok(c, newState.items);
  });
  // REMOVE item from cart
  app.delete('/api/cart/:sessionId/:productId', async (c) => {
    const { sessionId, productId } = c.req.param();
    const cart = new CartEntity(c.env, sessionId);
    const newState = await cart.removeItem(productId);
    return ok(c, newState.items);
  });
  // CLEAR cart
  app.delete('/api/cart/:sessionId', async (c) => {
    const { sessionId } = c.req.param();
    const cart = new CartEntity(c.env, sessionId);
    const newState = await cart.clearCart();
    return ok(c, newState.items);
  });
}