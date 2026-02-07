const Product = require('../models/Product');

exports.createProduct = async (req,res)=>{
    const {name,description,price,stock} = req.body;
    const tenant_id = req.user.tenant_id;

    await Product.create(tenant_id,name,description,price,stock);
    res.json({message:'Produit ajouté'});
};

exports.getProducts = async (req,res)=>{
    const products = await Product.getAll();
    res.json(products);
};