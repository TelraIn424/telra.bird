import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <img
                id="toothpaste"
                src={`${import.meta.env.BASE_URL}images/toothpaste.png`}
                alt=""
            />

            <p id="footText">
                © 2026 Telra. All artworks are original and may not be
                reproduced without permission.
            </p>

            <p id="footText2">© 2026 Telra</p>
        </footer>
    );
}

export default Footer;