"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
let products = [];
// GET request for all products:
router.get('/', (req, res) => {
    res.status(200).json(products);
});
// POST request to add one product:
router.post('/', (req, res) => {
    const { product_name, product_description, product_price } = req.body;
    const newProduct = {
        product_name,
        product_description,
        product_price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});
// GET request to fetch one product based on id:
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product)
        return res.status(404).json({
            message: "ID not found."
        });
    res.json(product);
});
// PUT request to update one product based on id:
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1)
        return res.status(404).json({
            message: "ID not found."
        });
    products[index] = Object.assign(Object.assign({}, products[index]), req.body);
    res.json(products[index]);
});
// DELETE request to delete one product based on id:
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    products = products.filter(p => p.id !== id);
    res.status(204).send();
});
exports.default = router;
