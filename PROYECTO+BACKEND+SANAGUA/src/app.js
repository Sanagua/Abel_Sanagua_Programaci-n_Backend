import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { engine } from "express-handlebars";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

// SOCKETS
io.on("connection", socket => {
    console.log("Cliente conectado");

    socket.on("newProduct", product => {
        io.emit("productAdded", product);
    });

    socket.on("deleteProduct", id => {
        io.emit("productDeleted", id);
    });
});

httpServer.listen(8080, () => {
    console.log("Servidor corriendo en puerto 8080");
});
