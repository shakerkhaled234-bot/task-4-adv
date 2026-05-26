import { useEffect, useState } from "react";
import Form from "../components/form/Form";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"; 
export interface logindata {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<logindata>({ email: "", password: "" });

  useEffect(() => {
    if (data.email !== "") {
      fetch("https://dashboard-i552.onrender.com/api/login", {
        method: "POST",
        headers: {
          "accept": "application/json",
          "content-type": "application/json"
        },
        body: JSON.stringify(data),
      })
      .then(res => res.json())
      .then(res => {
        if (res.token) {
          localStorage.setItem("token", `Bearer ${res.token}`);
          navigate("/dashboard");
        }
      })
      .catch(err => console.log(err));
    }
  }, [data, navigate]); 

  return (
    <div className="login-page-container">
      <div className="login-card">
 
        <div className="brand-logo">
          focal<span>X</span>
        </div>
        
        <Form
          title="SIGN IN"
          inputs={[
            {
              name: "email",
              type: "email",
              placeholder: "Enter your email"
            },
            {
              name: "password",
              type: "password",
              placeholder: "Enter your password"  
            }
          ]}
          submit="SIGN IN"
          setData={setData}
        />
    
        <p className="auth-redirect">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;