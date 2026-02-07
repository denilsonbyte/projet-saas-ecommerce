import {useState} from 'react';
import axios from 'axios';

function Login(){

const [email,setEmail]=useState('');
const [password,setPassword]=useState('');

const submit=async e=>{
e.preventDefault();
const res=await axios.post('http://localhost:5000/api/auth/login',{email,password});
localStorage.setItem('token',res.data.token);
alert('Connecté');
};

return(
<form onSubmit={submit}>
<h2>Login</h2>
<input onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
<input type="password" onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
<button>Login</button>
</form>
)
}

export default Login;