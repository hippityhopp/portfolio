import { useState } from "react";
import menu from "../assets/menu.svg";
import close from "../assets/close.svg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <h2>Hope Horvath</h2>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="menu-list"
        className="menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <img src={close} alt="Close" />
        ) : (
          <img src={menu} alt="Menu" />
        )}
      </button>
      <ul id="menu-list" className={isOpen ? "list open" : "list"}>
        <li>
          <a href="#projects">My Work</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#pottery">Pottery</a>
        </li>
        <li>
          <a href="#contact">Contact Me</a>
        </li>
      </ul>
    </header>
  );
}

export default Header;
