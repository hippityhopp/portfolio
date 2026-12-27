import { useState } from "react";
import menu from "../assets/menu.svg";
import close from "../assets/close.svg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-content">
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
      </div>
      <ul id="menu-list" className={isOpen ? "list open" : "list"}>
        <li>
          <a href="#projects" onClick={() => setIsOpen(false)}>
            My Work
          </a>
        </li>
        <li>
          <a href="#experience" onClick={() => setIsOpen(false)}>
            Experience
          </a>
        </li>
        <li>
          <a href="#pottery" onClick={() => setIsOpen(false)}>
            Pottery
          </a>
        </li>
        <li>
          <a href="#contact" onClick={() => setIsOpen(false)}>
            Contact Me
          </a>
        </li>
      </ul>
    </header>
  );
}

export default Header;
