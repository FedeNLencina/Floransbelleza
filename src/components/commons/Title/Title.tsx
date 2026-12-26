import React from "react";
import "./title.css";

type TitleProps = {
  titleText: string;
  id?: string;
};

export const Title = ({ titleText, id }: TitleProps) => {
  return (
    <div className="text-center">
      <h2 className="textTitle" id={id}>
        {titleText}
      </h2>
    </div>
  );
};
