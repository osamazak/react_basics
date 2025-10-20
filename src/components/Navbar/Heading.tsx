import { ReactNode } from "react";
import { Fragment } from "react/jsx-runtime";

const Heading = (props: { title: string; children: ReactNode }) => {
  const { title, children } = props;
  console.log(props);
  return (
    <Fragment>
      <h1>
        {title} <span>{children}</span>{" "}
      </h1>
    </Fragment>
  );
};

export default Heading;
