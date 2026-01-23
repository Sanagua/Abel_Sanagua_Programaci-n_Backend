import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const manager = new CartManager("src/data/carts.json");

// Crear carrito
router.post("/", async (req,res)=>{
    const cart = await manager.createCart();
    res.status(201).json(cart);
});

// Traer carrito con productos completos
router.get("/:cid", async (req,res)=>{
    const cart = await manager.getCartById(Number(req.params.cid));
    if(!cart) return res.status(404).send("Carrito no encontrado");
    // Para simplificar: devolver producto completo con info mínima
    res.json(cart);
});

// Agregar producto
router.post("/:cid/products/:pid", async (req,res)=>{
    const updated = await manager.addProductToCart(Number(req.params.cid), Number(req.params.pid));
    updated ? res.json(updated) : res.status(404).send("Carrito no encontrado");
});

// Actualizar cantidad de un producto
router.put("/:cid/products/:pid", async (req,res)=>{
    const carts = await manager.getCarts();
    const cart = carts.find(c => c.id === Number(req.params.cid));
    if(!cart) return res.status(404).send("Carrito no encontrado");

    const product = cart.products.find(p => p.product === Number(req.params.pid));
    if(!product) return res.status(404).send("Producto no encontrado");
    product.quantity = req.body.quantity;
    await manager.saveCarts(carts);
    res.json(cart);
});

// Reemplazar todos los productos del carrito
router.put("/:cid", async (req,res)=>{
    const carts = await manager.getCarts();
    const cart = carts.find(c => c.id === Number(req.params.cid));
    if(!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = req.body.products; // [{product: id, quantity: n}]
    await manager.saveCarts(carts);
    res.json(cart);
});

// Eliminar un producto del carrito
router.delete("/:cid/products/:pid", async (req,res)=>{
    const carts = await manager.getCarts();
    const cart = carts.find(c => c.id === Number(req.params.cid));
    if(!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = cart.products.filter(p => p.product !== Number(req.params.pid));
    await manager.saveCarts(carts);
    res.json(cart);
});

// Vaciar carrito
router.delete("/:cid", async (req,res)=>{
    const carts = await manager.getCarts();
    const cart = carts.find(c => c.id === Number(req.params.cid));
    if(!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = [];
    await manager.saveCarts(carts);
    res.json(cart);
});

export default router;
