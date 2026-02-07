import {useState} from 'react';
import axios from 'axios';

function Register(){

const [name,setName]=useState('');
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');

const submit=async e=>{
e.preventDefault();
await axios.post('http://localhost:5000/api/auth/register',{name,email,password});
alert('Compte créé');
};

return(
<form onSubmit={submit}>
<h2>Register</h2>
<input onChange={e=>setName(e.target.value)} placeholder="Nom"/>
<input onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
<input type="password" onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
<button>Register</button>
</form>
)
}

export default Register;