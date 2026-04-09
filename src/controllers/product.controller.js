import * as productService from '../services/product.service.js';


export const get = (req, res) => {
    
    res.send(productService.getAll());
};

export const getOne = (req, res) => {
    const { id } = req.params;
    
    const product = productService.getById(id);

    if (!product) {
        res.sendStatus(404);
    }
    res.send(productService.normalizeProduct(product));
};

export const addProduct = (req, res) => {
    const { title } = req.body;
    
    if (typeof title !== 'string') {
        res.resStatus(422);
    }
    
    productService.createProduct(title);
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.sendStatus(201);
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { title } = req.body;

    const product = await productService.update(id, title);
    
    if (!product) {
        res.sendStatus(404);
        return;
    }

    res.send(product);
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    
    const isDeleted = await productService.deleteById(id);

    if (isDeleted) {
        res.sendStatus(404);
    }

    res.send();
};


export const updateAndDeleteMany =  async (req, res, next) => {
    const action = req.query;
    const { ids, items } = req.body;

    if (action === 'deletion') {
        await productService.deleteMany(ids);

        res.sendStatus(200);
        return;
    }

    if (action === 'update') {
        for (const { id, title } of items) {
            const oldProduct = products.find(product => product.id === id);
            if (!oldProduct) {
                continue;
            }
    
            Object.assign(oldProduct, { title });
        }
        res.sendStatus(200);
        return;
    }

    res.sendStatus(422);
};
