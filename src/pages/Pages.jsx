import "./Pages.css";

function Pages() {
    return (
        <>
            <div className="home">
                <p id="furry">your local furry</p>
                <p id="name">TELRA</p>
                <p id="birdie">a weird bird on the internet</p>
            </div>

            <div className="uhmIntro">
                <p id="nameTwo">TELRA</p>
                <p id="aText">a student in IT</p>

                <br />

                <p id="orange">commissions</p>
                <p id="aText">don't be shy I don't bite :)</p>

                <br />

                <p id="orange">contacts</p>
            </div>

            <div className="footer">
                <img
                    id="toothpaste"
                    src={`${import.meta.env.BASE_URL}images/toothpaste.png`}
                    alt=""
                />

                <p id="footText">
                    © 2026 Telra. All artworks are original and may not be
                    reproduced without permission
                </p>

                <p id="footText2">© 2026 Telra</p>
            </div>
        </>
    );
}

export default Pages;
