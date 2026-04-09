import express from 'express';
import cors from 'cors';
import productRouter  from './routes/product.route.js';


const PORT =  process.env.PORT2 || 8000;

const app = express();

app.use(cors());
app.use(express.json());
app.use('/', (req, res, next) => {
    console.log('Hello');
    next();
});

app.use('/products', productRouter);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
