const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Haplos",
    category: "Necklace",
    oldPrice: 499,
    price: 349,
    discount: 30,
    rating: 5,
    image: "/assets/product1.png"
  },
  {
    id: 2,
    name: "Sinag",
    category: "Earrings",
    oldPrice: 459,
    price: 329,
    discount: 28,
    rating: 4.8,
    image: "/assets/product2.png"
  },
  {
    id: 3,
    name: "Panata",
    category: "Bracelet",
    oldPrice: 599,
    price: 449,
    discount: 25,
    rating: 4.9,
    image: "/assets/product3.png"
  },
  {
    id: 4,
    name: "Mutya",
    category: "Ring",
    oldPrice: 799,
    price: 599,
    discount: 25,
    rating: 5,
    image: "/assets/product4.png"
  },
  {
    id: 5,
    name: "Diwa",
    category: "Necklace",
    oldPrice: 489,
    price: 339,
    discount: 31,
    rating: 4.7,
    image: "/assets/product5.png"
  },
  {
    id: 6,
    name: "Dalisay",
    category: "Earrings",
    oldPrice: 429,
    price: 299,
    discount: 30,
    rating: 4.8,
    image: "/assets/product6.png"
  },
  {
    id: 7,
    name: "Ugnay",
    category: "Bracelet",
    oldPrice: 569,
    price: 419,
    discount: 26,
    rating: 4.9,
    image: "/assets/product7.png"
  },
  {
    id: 8,
    name: "Yaman",
    category: "Ring",
    oldPrice: 699,
    price: 529,
    discount: 24,
    rating: 5,
    image: "/assets/product8.png"
  },
  {
    id: 9,
    name: "Tala",
    category: "Necklace",
    oldPrice: 459,
    price: 319,
    discount: 31,
    rating: 4.8,
    image: "/assets/product9.png"
  },
  {
    id: 10,
    name: "Kislap",
    category: "Earrings",
    oldPrice: 479,
    price: 349,
    discount: 27,
    rating: 4.9,
    image: "/assets/product10.png"
  },
  {
    id: 11,
    name: "Daloy",
    category: "Bracelet",
    oldPrice: 649,
    price: 499,
    discount: 23,
    rating: 4.7,
    image: "/assets/product11.png"
  },
  {
    id: 12,
    name: "Tangi",
    category: "Ring",
    oldPrice: 559,
    price: 399,
    discount: 29,
    rating: 4.8,
    image: "/assets/product12.png"
  },
  {
    id: 13,
    name: "Gunita",
    category: "Necklace",
    oldPrice: 529,
    price: 389,
    discount: 26,
    rating: 5,
    image: "/assets/product13.png"
  },
  {
    id: 14,
    name: "Liwanag",
    category: "Earrings",
    oldPrice: 449,
    price: 319,
    discount: 29,
    rating: 4.7,
    image: "/assets/product14.png"
  },
  {
    id: 15,
    name: "Hibla",
    category: "Bracelet",
    oldPrice: 679,
    price: 519,
    discount: 24,
    rating: 4.9,
    image: "/assets/product15.png"
  },
  {
    id: 16,
    name: "Luna",
    category: "Ring",
    oldPrice: 499,
    price: 359,
    discount: 28,
    rating: 4.8,
    image: "/assets/product16.png"
  },
  {
    id: 17,
    name: "Sinta",
    category: "Necklace",
    oldPrice: 559,
    price: 419,
    discount: 25,
    rating: 5,
    image: "/assets/product17.png"
  },
  {
    id: 18,
    name: "Ulayaw",
    category: "Earrings",
    oldPrice: 439,
    price: 309,
    discount: 30,
    rating: 4.6,
    image: "/assets/product18.png"
  },
  {
    id: 19,
    name: "Bituin",
    category: "Bracelet",
    oldPrice: 729,
    price: 549,
    discount: 25,
    rating: 4.9,
    image: "/assets/product19.png"
  },
  {
    id: 20,
    name: "Giliw",
    category: "Ring",
    oldPrice: 589,
    price: 429,
    discount: 27,
    rating: 5,
    image: "/assets/product20.png"
  }
];

app.get("/", (req, res) => {
  res.send("E-commerce Product API is running...");
});


app.get("/api/products", (req, res) => {
  res.json(products);
});


app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});


app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});


app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
