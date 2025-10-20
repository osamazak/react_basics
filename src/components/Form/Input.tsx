import { ChangeEvent } from "react";
import { IFormInput, IUserData } from "../../interfaces";

interface IProps {
  formInput: IFormInput;
  registerUserData: IUserData;
  setRegisterUserData: (user: IUserData) => void;
}

export default function Input({
  formInput,
  registerUserData,
  setRegisterUserData,
}: IProps) {
  function onChangeHandler(event: ChangeEvent<HTMLInputElement>) {
    const { value, name } = event.target;
    setRegisterUserData({
      ...registerUserData,
      [name]: value,
    });
  }
  return (
    <div className="input-wrapper">
      <label htmlFor="username">{formInput.label}:</label>
      <input
        type={formInput.type}
        id={formInput.id}
        name={formInput.name}
        onChange={onChangeHandler}
        value={registerUserData[formInput.name]}
        required
      />
    </div>
  );
}
