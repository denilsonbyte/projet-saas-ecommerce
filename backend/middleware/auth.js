const jwt = require('jsonwebtoken');
const SECRET = 'secret123';

module.exports = (req,res,next)=>{
    const token = req.headers['authorization'];
    if(!token) return res.status(401).json({message:'Token manquant'});

    jwt.verify(token,SECRET,(err,user)=>{
        if(err) return res.status(403).json({message:'Token invalide'});
        req.user = user;
        next();
    });
};