import { formInputList } from "../../data";
import { IUserData } from "../../interfaces";
import Input from "./input";

interface IProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  registerUserData: IUserData;
  setRegisterUserData: (user: IUserData) => void;
}

export default function Register({
  isLoggedIn,
  setIsLoggedIn,
  registerUserData,
  setRegisterUserData,
}: IProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoggedIn(!isLoggedIn);
  }

  const formInputs = formInputList.map((input) => (
    <Input
      key={input.name}
      formInput={input}
      registerUserData={registerUserData}
      setRegisterUserData={setRegisterUserData}
    />
  ));
  return (
    <div>
      <h2>Register Form from Here</h2>
      <form onSubmit={handleSubmit} className="register-form">
        {formInputs}
        <button type="submit">REGISTER</button>
      </form>
    </div>
  );
}
