import { useState } from "react";
import "./index.css"
const Registration = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [age, setage] = useState("");
  const [password, setpassword] = useState("");
  //   const[data,setdata]=useState('')

  const onSubmitForm = async (e) => {
    e.preventDefault();
    const inputValues = {
      name,
      email,
      age,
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
      const data =await fetch("http://localhost:3000/register", options);
      const res = await data.json();
      console.log("success", res);
    } catch (e) {
      console.log(e.message);
    }
    
  };

  const onchnageName = (event) => {
    setname(event.target.value);
  };
  const onchnageemail = (event) => {
    setemail(event.target.value);
  };
  const onchnageage = (event) => {
    setage(event.target.value);
  };
  const onchnagepassword = (event) => {
    setpassword(event.target.value);
  };
  return (
    <div>
      <form onSubmit={onSubmitForm} className="form-component">
        <input
          type="text"
          onChange={onchnageName}
          value={name}
          placeholder="Enter your name"
        />
        <input
          type="text"
          onChange={onchnageemail}
          value={email}
          placeholder="Enter your email"
        />
        <input
          type="text"
          onChange={onchnageage}
          value={age}
          placeholder="Enter your age"
        />
        <input
          type="password"
          onChange={onchnagepassword}
          value={password}
          placeholder="Enter your password"
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
export default Registration;