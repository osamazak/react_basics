import "./Form.scss";
import { IUserData } from "../../interfaces";

import Register from "./Register";
import Login from "./Login";

interface IProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  formTypeLogin: boolean;
  setFormTypeLogin: (val: boolean) => void;
  registerUserData: IUserData;
  setRegisterUserData: (user: IUserData) => void;
}

export default function Form({
  isLoggedIn,
  setIsLoggedIn,
  formTypeLogin,
  setFormTypeLogin,
  registerUserData,
  setRegisterUserData,
}: IProps) {
  return (
    <div>
      <>
        {/* 🔘 Toggle Buttons */}
        <div style={{ display: "flex", gap: "2rem", marginBottom: "1rem" }}>
          <button
            onClick={() => setFormTypeLogin(true)}
            style={{
              backgroundColor: formTypeLogin ? "#007bff" : "#ccc",
              color: "white",
              padding: "0.5rem 1rem",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Login
          </button>
          <button
            onClick={() => setFormTypeLogin(false)}
            style={{
              backgroundColor: !formTypeLogin ? "#007bff" : "#ccc",
              color: "white",
              padding: "0.5rem 1rem",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Register
          </button>
        </div>

        {/* 🔄 Conditional Forms */}
        {formTypeLogin ? (
          <Login isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        ) : (
          <Register
            registerUserData={registerUserData}
            setRegisterUserData={setRegisterUserData}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        )}
      </>
    </div>
  );
}
