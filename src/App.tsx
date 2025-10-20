import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Form from "./components/Form";
import UserDetails from "./components/Form/UserDetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formTypeLogin, setFormTypeLogin] = useState(true);
  const [registerUserData, setRegisterUserData] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      {isLoggedIn ? (
        <UserDetails user={registerUserData} />
      ) : (
        <Form
          formTypeLogin={formTypeLogin}
          setFormTypeLogin={setFormTypeLogin}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
          registerUserData={registerUserData}
          setRegisterUserData={setRegisterUserData}
        />
      )}
    </>
  );
}

export default App;
