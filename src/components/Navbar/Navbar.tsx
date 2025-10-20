import { Fragment } from "react/jsx-runtime";
import "./Navbar.scss";
import Heading from "./Heading";

const styles = {
  list: {
    listStyle: "none",
    display: "flex",
    justifyContent: "space-between",
    gap: "2rem",
    color: "#123468",
    fontSize: "2rem",
  },
  listItem: {
    textDecoration: "none",
    fontSize: "24px",
    color: "#FFF",
  },
};

interface IProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
}

export default function Navbar({ isLoggedIn, setIsLoggedIn }: IProps) {
  function changeText() {
    setIsLoggedIn(!isLoggedIn);
  }
  return (
    <Fragment>
      <div className="header">
        <Heading title={"Navbar"}>
          <span>🧭</span>
        </Heading>
        <ul className="list-nav" style={styles.list}>
          <li>
            <a style={styles.listItem} href="#">
              About
            </a>
          </li>
          <li>
            <a style={styles.listItem} href="">
              Contact
            </a>
          </li>
          <li>
            <a style={styles.listItem} href="">
              Company
            </a>
          </li>
          <li>
            <a style={styles.listItem} href="">
              Service
            </a>
          </li>
        </ul>
        <button style={{ textTransform: "uppercase" }} onClick={changeText}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </Fragment>
  );
}
