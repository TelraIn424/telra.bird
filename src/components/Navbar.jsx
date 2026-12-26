import { useState } from "react";
import "./Navbar.css";

function Navbar() {
    const [navOpen, setNavOpen] = useState(false);
    const currentPage = window.location.pathname;

    function openNav() {
        setNavOpen(true);
    }

    function closeNav() {
        setNavOpen(false);
    }

    return (
        <>
            {/* Mobile navbar */}
            <div
                id="mobileNav"
                style={{ width: navOpen ? "100%" : "0" }}
            >
                <ul id="mobileNavUi">
                    <li className="mobileNavLi" id="mobileNavLiSmth">
                        <a
                            href="#"
                            className="closeButton"
                            onClick={(e) => {
                                e.preventDefault();
                                closeNav();
                            }}
                        >
                            &times;
                        </a>
                    </li>

                    <li className="mobileNavLi" id="mobileNavLi1">
                        <a href="index.html">HOME</a>
                    </li>

                    <li className="mobileNavLi" id="mobileNavLi2">
                        <a href="wipPage.html">ABOUT</a>
                    </li>

                    <li className="mobileNavLi" id="mobileNavLi3">
                        <a href="wipPage.html">GALLERY</a>
                    </li>
                </ul>
            </div>

            {/* Hamburger button */}
            <button
                id="openButton"
                className={navOpen ? "hidden" : ""}
                onClick={openNav}
            >
                &#9776;
            </button>

            {/* Desktop navbar */}
            <div className="navBar">
                <ul id="navUl">
                    <li className="navLi" id="navLi4">
                        <a>
                            <img
                                id="navLi4Img"
                                src={`${import.meta.env.BASE_URL}images/dowPiano.gif`}
                                alt=""
                            />
                        </a>
                    </li>

                    <li className="navLi">
                        <a>
                            <img
                                id="navLi5Img"
                                src={`${import.meta.env.BASE_URL}images/arrow.png`}
                                alt=""
                            />
                        </a>
                    </li>

                    <li className="navLi" id="navLi5">
                        <a>click me to change to dark mode!</a>
                    </li>

                    <li className="navLi" id="navLi1">
                        <a href="wipPage.html">GALLERY</a>
                    </li>

                    <li className="navLi" id="navLi2">
                        <a href="wipPage.html">ABOUT</a>
                    </li>

                    <li className="navLi" id="navLi3">
                        <a 
                            href="index.html"
                            className={currentPage.endsWith("index.html") || currentPage === "/" ? "active" : ""}
                        >
                            HOME
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
}

export default Navbar;