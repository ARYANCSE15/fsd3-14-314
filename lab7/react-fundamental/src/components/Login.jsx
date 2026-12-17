import { useState } from "react"

const Login =() =>{
    const[Username,setUsername] = useState("");
    const[password,setPassword] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(Username,password);
    };


    return(
        <div>
            <form onSubmit={handleSubmit}>
            <input type = "text" name="username" id="" placeholder="Enter Username" onChange = {(e)=>setUsername(e.target.value)} />
            <input type = "password" name="password" id="" placeholder="Enter Password" onChange={(e) => setPassword(e.target.value)}/>
            <button type="submit">Login</button>
            </form>
        </div>
    )
}