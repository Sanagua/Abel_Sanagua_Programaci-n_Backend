import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const manager = new ProductManager("src/data/products.json");

// GET con paginación, filtro y ordenado
router.get("/", async (req, res) => {
    const { limit = 10, page = 1, sort, query } = req.query;
    let products = await manager.getProducts();

    // Filtrar
    if (query) products = products.filter(p => p.category === query || p.status === query);

    // Ordenar
    if (sort === "asc") products.sort((a,b)=> a.price - b.price);
    if (sort === "desc") products.sort((a,b)=> b.price - a.price);

    const totalPages = Math.ceil(products.length / limit);
    const start = (page - 1) * limit;
    const end = start + Number(limit);
    const payload = products.slice(start, end);

    res.json({
        status: "success",
        payload,
        totalPages,
        prevPage: page > 1 ? Number(page) - 1 : null,
        nextPage: page < totalPages ? Number(page) + 1 : null,
        page: Number(page),
        hasPrevPage: page > 1,
        hasNextPage: page < totalPages,
        prevLink: page > 1 ? `/api/products?limit=${limit}&page=${page-1}` : null,
        nextLink: page < totalPages ? `/api/products?limit=${limit}&page=${Number(page)+1}` : null
    });
});

// GET detalle producto
router.get("/:pid", async (req,res)=>{
    const product = await manager.getProductById(Number(req.params.pid));
    product ? res.json(product) : res.status(404).send("Producto no encontrado");
});

export default router;
