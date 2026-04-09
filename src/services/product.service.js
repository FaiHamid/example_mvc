import { v4 as uuidv4 } from 'uuid';
import { Client } from 'pg'
import { sequelize } from '../db.js';
import { DataTypes, Op, QueryTypes } from 'sequelize';

const Product = sequelize.define(
  'Product',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // createdAt: {
    //     type: DataTypes.DATE,
    //     field: 'created_at',
    //     allowNull: false,
    //     defaultValue: DataTypes.NOW
    // }
  },
  {
    tableName: 'products',
    updatedAt: false,
    createdAt: false
  },
);


export const getAll = async () => {
    const result = await Product.findAll();
    return result;
}

export const getById = async (id) => {
    const result = await Product.findByPk(id);
    return result || null;
}

export const deleteById = async (id) => {
    const deletedCount = await Product.destroy({
        where: {
            id: id
        }
    });

    return deletedCount > 0;
}


export const createProduct = async (title) => {
    const newProduct = await Product.create({
        title
    });

    return newProduct;
}

export const update = async (id, title) => {
    return Product.update({ title }, { where: { id } });
}


// app.patch('/products', express.json(), (req, res, next) => {
//     const action = req.query;
//     const { ids, items } = req.body;

//     if (action === 'deletion') {
//         const newProducts = products.filter(product => !ids.includes(product.id));

//         products = newProducts;
//         res.sendStatus(200);
//         return;
//     }

//     if (action === 'update') {
//         for (const { id, title } of items) {
//             const oldProduct = products.find(product => product.id === id);
//             if (!oldProduct) {
//                 continue;
//             }
    
//             Object.assign(oldProduct, { title });
//         }
//         res.sendStatus(200);
//         return;
//     }

//     res.sendStatus(422);
// });

export const deleteMany = async (ids) => {
    // sequelize.query(
    //     `DELETE from products
    //     WHERE id IN (?)
    //     `,
    //     {
    //         replacements: [ids],
    //     }
    // )
    return Product.destroy({ where: { id: { [Op.in]: ids }} })
}

export const updateMany = async (products) => {
    await Product.bulkCreate(products, {
        updateOnDuplicate: ['title']
    })
    // for (const { id, title } of products) {
    //     await update(id, title);
    // }
}




export const isUUID = (id) => {
    const pattern = /^[0-9a-f-]+$/i;
    return pattern.test(id);
}







export const normalizeProduct = ({ id, title }) => {
    return { id, title };
}