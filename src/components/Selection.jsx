import React, { useState } from "react";
import "../styles/App.css";

const Selection = (props) => {
  const { applyColor } = props;

  const [selectionStyle, setSelectionStyle] = useState({
    background: "",
  });

  const updateSelectionStyle = (newStyle) => {
    setSelectionStyle(newStyle);
  };
  return (
    <div className="fix-box" style={selectionStyle} onClick={() => applyColor(updateSelectionStyle)}>
      Selection
    </div>
  );
};

export default Selection;
