const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


const products = [
    {
        id: 1,
        name: "Mirasol",
        category: "Necklace",
        oldPrice: 399,
        price: 299,
        discount: 25,
        rating: 5,
        image: "/src/assets/product1.png"
    },
    {
        id: 2,
        name: "Mariposa",
        category: "Necklace",
        oldPrice: 249,
        price: 229,
        discount: 5,
        rating: 5,
        image: "/src/assets/product2.png"
    },
    {
        id: 3,
        name: "Tahan",
        category: "Necklace",
        oldPrice: 499,
        price: 359,
        discount: 10,
        rating: 5,
        image: "/src/assets/product3.png"
    },
    {
        id: 4,
        name: "Pilak",
        category: "Bracelet",
        oldPrice: 350,
        price: 299,
        discount: 5,
        rating: 5,
        image: "/src/assets/product4.png"
    },
    {
        id: 5,
        name: "Tahan V2",
        category: "Bracelet",
        oldPrice: 299,
        price: 159,
        discount: 10,
        rating: 5,
        image: "/src/assets/product5.png"
    },
    {
        id: 6,
        name: "Hiraya",
        category: "Bracelet",
        oldPrice: 500,
        price: 489,
        discount: 10,
        rating: 5,
        image: "/src/assets/product6.png"
    },
    {
        id: 7,
        name: "Bulaklak",
        category: "Earrings",
        oldPrice: 399,
        price: 199,
        discount: 50,
        rating: 5,
        image: "/src/assets/product7.png"
    }
];


app.use("/assets", express.static("src/assets"));

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

app.get("/", (req, res) => {
  res.send("E-commerce Product API is running...");
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
