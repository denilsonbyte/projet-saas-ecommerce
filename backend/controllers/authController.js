const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const SECRET = 'secret123';

exports.register = async (req,res)=>{
    const {name,email,password} = req.body;
    await User.create(name,email,password);
    res.json({message:'Utilisateur créé'});
};

exports.login = async (req,res)=>{
    const {email,password} = req.body;

    const user = await User.findByEmail(email);
    if(!user) return res.status(404).json({message:'Utilisateur non trouvé'});

    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.status(401).json({message:'Mot de passe incorrect'});

    const token = jwt.sign(
        {id:user.id,tenant_id:user.tenant_id,role:user.role},
        SECRET,
        {expiresIn:'1h'}
    );

    res.json({token});
};