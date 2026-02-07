const Order = require('../models/Order');
const Payment = require('../models/Payment');

exports.createOrder = async (req,res)=>{

    const {items,total,method} = req.body;
    const user_id = req.user.id;

    const order_id = await Order.createOrder(user_id,total);

    for(const item of items){
        await Order.addItem(order_id,item.product_id,item.quantity);
    }

    await Payment.createPayment(order_id,method);

    res.json({message:'Commande réussie'});
};