import { useState } from "react";
// import "./index.css"
const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  //   const[data,setdata]=useState('')

  const onSubmitForm = async (e) => {
    e.preventDefault();
    const inputValues = {
      email,
      password,
    };

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(inputValues),
    };

    try {
      const data =await fetch("https://backend-c0ae.onrender.com/login", options);
      const res = await data.json();
      console.log("success", res);
    } catch (e) {
      console.log(e.message);
    }
    
  };

  const onchnageemail = (event) => {
    setemail(event.target.value);
  };

  const onchnagepassword = (event) => {
    setpassword(event.target.value);
  };
  return (
    <div>
      <form onSubmit={onSubmitForm} className="form-component">
  
        <input
          type="text"
          onChange={onchnageemail}
          value={email}
          placeholder="Enter your email"
        />

        <input
          type="password"
          onChange={onchnagepassword}
          value={password}
          placeholder="Enter your password"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};
export default Login;