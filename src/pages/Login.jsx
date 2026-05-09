import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <h1>Login Page</h1>

      <button
  onClick={() => {
    login();
    navigate("/admin");
  }}
>
        Log In
      </button>
    </div>
  );
}

export default Login;