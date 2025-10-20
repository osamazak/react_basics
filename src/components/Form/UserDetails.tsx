import { IUserData } from "../../interfaces";
interface IProps {
  user: IUserData;
}

export default function UserDetails({ user }: IProps) {
  return (
    <div>
      <ul className="li">
        <li style={{ textAlign: "left", fontWeight: "bold" }}>
          username: {user.username}
        </li>
        <li style={{ textAlign: "left", fontWeight: "bold" }}>
          email: {user.email}
        </li>
        <li style={{ textAlign: "left", fontWeight: "bold" }}>
          password: {user.password}
        </li>
        <li style={{ textAlign: "left", fontWeight: "bold" }}>
          phone: {user.phone}
        </li>
        <li style={{ textAlign: "left", fontWeight: "bold" }}>
          address: {user.address}
        </li>
      </ul>
    </div>
  );
}
