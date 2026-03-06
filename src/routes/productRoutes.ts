import { Router, Request, Response } from "express";

const router = Router();

let products: any[] = []

// GET request for all products:

router.get('/', (req: Request, res: Response) => {
    res.status(200).json(products);
})

// POST request to add one product:

router.post('/', (req: Request, res: Response) => {
    const {product_name, product_description, product_price } = req.body;
    
    const newProduct = {
        product_name,
        product_description,
        product_price
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

// GET request to fetch one product based on id:

router.get('/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);

    const product  = products.find(p => p.id === id);
    if (!product) 
        return res.status(404).json({
            message: "ID not found."
        })
        
        res.json(product)
    })

// PUT request to update one product based on id:

router.put('/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);

    const index = products.findIndex(p => p.id === id)

    if (index === -1)
        return res.status(404).json({
            message: "ID not found."
        });
        
        products[index] = { ...products[index], ...req.body };
        res.json(products[index]);
    })

// DELETE request to delete one product based on id:

router.delete('/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    products = products.filter(p => p.id !== id);
    res.status(204).send();
})

export default router;