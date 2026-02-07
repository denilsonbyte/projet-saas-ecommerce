import {useEffect,useState} from 'react';
import axios from 'axios';

function ProductList(){

const [products,setProducts]=useState([]);

useEffect(()=>{
axios.get('http://localhost:5000/api/products')
.then(res=>setProducts(res.data))
},[]);

return(
<div>
<h2>Produits</h2>
{products.map(p=>(
<div key={p.id}>
<h3>{p.name}</h3>
<p>{p.description}</p>
<p>{p.price}$</p>
</div>
))}
</div>
)
}

export default ProductList;