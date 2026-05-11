import React from "react";

function Header(props) {
  return (
    <header>
      <h1>{props.title}</h1>
      <h3>By {props.author}</h3>
    </header>
  );
}

export default Header;