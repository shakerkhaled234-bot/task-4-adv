import Form from "../components/form/Form"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import "./Register.css"; 

export interface Registerdata {
  first_name: string;
  last_name: string;
  user_name: string;
  email: string;
  password: string;
  password_confirmation: string;
  profile_image: Blob | null;
}

const Register = () => {
  const [data, setData] = useState<Registerdata>({
    first_name: "",
    last_name: "",
    user_name: "",
    email: "",
    password: "",
    password_confirmation: "",
    profile_image: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (data.first_name !== "" && data.profile_image !== null) {
      const body = new FormData();
      body.append("first_name", data.first_name);
      body.append("last_name", data.last_name);
      body.append("user_name", data.user_name);
      body.append("email", data.email);
      body.append("password", data.password);
      body.append("password_confirmation", data.password_confirmation);
      body.append("profile_image", data.profile_image);

      fetch("https://dashboard-i552.onrender.com/api/register", {
        method: "POST",
        headers: {
          "accept": "application/json"
   
        },
        body: body
      })
      .then(res => res.json())
      .then(res => {
        if (res?.data?.token) {
          localStorage.setItem("token", `Bearer ${res.data.token}`);
          navigate("/dashboard");
        }
      })
      .catch(err => console.log(err));
    }
  }, [data, navigate]);

  return (
    <div className="register-page-container">
      <div className="register-card">
        {/* الشعار العلوي */}
        <div className="brand-logo">
          focal<span>X</span>
        </div>

        <Form
          title="SIGN UP"
          inputs={[
            {
              name: "name", 
              type: "group",
              placeholder: ""
            },
            {
              name: "email",
              type: "email",
              placeholder: "Enter your email"
            },
            {
              name: "password_group", 
              type: "password_combine",
              placeholder: ""
            },
            {
              name: "profile_image",
              type: "file",
              placeholder: ""
            }
          ]}
          submit="SIGN UP"
          setData={setData}
        />

        <p className="auth-redirect">
          Do you have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;