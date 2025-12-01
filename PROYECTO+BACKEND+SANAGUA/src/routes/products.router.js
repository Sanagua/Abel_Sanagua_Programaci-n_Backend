import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const manager = new ProductManager("src/data/products.json");

router.get("/", async (req, res) => {
    const products = await manager.getProducts();
    res.json(products);
});

router.get("/:pid", async (req, res) => {
    const id = Number(req.params.pid);
    const product = await manager.getProductById(id);

    product ? res.json(product) : res.status(404).send("Producto no encontrado");
});

router.post("/", async (req, res) => {
    const product = req.body;
    const created = await manager.addProduct(product);
    res.status(201).json(created);
});

router.put("/:pid", async (req, res) => {
    const id = Number(req.params.pid);
    const updated = await manager.updateProduct(id, req.body);
    
    updated ? res.json(updated) : res.status(404).send("Producto no encontrado");
});

router.delete("/:pid", async (req, res) => {
    const id = Number(req.params.pid);
    await manager.deleteProduct(id);
    res.send("Producto eliminado");
});

export default router;
