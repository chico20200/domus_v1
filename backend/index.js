const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API funcionando V1.1");
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});

    let products = [
        { id: 1, name: "Producto A", price: 10.99, category: "Electrónica", stock: 100 },
        { id: 2, name: "Producto B", price: 19.99, category: "Electrónica", stock: 50 },
        { id: 3, name: "Producto C", price: 5.49, category: "Ropa", stock: 200 }
    ];

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.get("/api/products/:id",(req, res)=> {
    const id = Number(req.params.id);
    const producto = products.find(p=>p.id===id);

    if(!producto){
        return res.status(404).json({message:"Producto no encontrado"})
    }

    return res.json(producto);
});

app.put("/api/products/:name",(req, res)=>{
    const name = String(req.params.name);
    const producto = products.find(p=>p.name===name);

    if(!producto){
        return res.status(404).json({message: "No se encontró producto"})
    }

    product.name = req.body.name ?? product.name;
    product.price = req.body.price ?? product.price;
    product.category = req.body.category ?? product.category;
    product.stock = req.body.stock ?? product.stock;

    res.json({
        message: "Producto actualizado correctamente",
        product
    });
})