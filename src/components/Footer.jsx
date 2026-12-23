import Logo from '../assets/logo.svg'

export default function Footer(){
    return(
        <footer>
            <img src={Logo} alt="Company Logo" />

            <div id="footer-grid">
                <div >
                <div>
                    <div className="footer-heading">
                        <svg aria-hidden="true" viewBox="0 0 24 24">
                            <path d="M12 2a8 8 0 0 0-8 8c0 5.7 8 12 8 12s8-6.3 8-12a8 8 0 0 0-8-8Zm0 11.2A3.2 3.2 0 1 1 12 6.8a3.2 3.2 0 0 1 0 6.4Z" fill="currentColor"/>
                        </svg>
                        <h5>Visit</h5>
                    </div>
                    <a href="https://www.google.com/maps/dir/?api=1&destination=308+1%2F2+S+Beverly+Dr%2C+Beverly+Hills%2C+CA+90212" target="_blank" rel="noopener noreferrer"><p>308 1/2 S Beverly Dr, Beverly Hills, CA 90212</p></a>
                    

                </div>
                <div>
                    <div className="footer-heading">
                        <svg aria-hidden="true" viewBox="0 0 24 24">
                            <path d="M6.6 2.8 3.8 4.2c-1.2.6-1.7 2-1.2 3.3 2.1 6 6.1 10 12.1 12.1 1.3.5 2.7 0 3.3-1.2l1.4-2.8-5-2.1-1.5 2.6c-3.1-1.4-5.5-3.8-6.9-6.9l2.6-1.5-2-4.9Z" fill="currentColor"/>
                        </svg>
                        <h5>Call</h5>
                    </div>
                    <a href="tel:+13105561121"><p>(310) 556-1121</p></a>
                    

                </div>
            </div>
            <div id="footer-links">
                <h5>On this page</h5>
                <ul>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#reviews">Reviews</a></li>
                    <li><a href="#find-us">Find us</a></li>
                    <li><a href="/Privacy-Policy.html">Privacy Policy</a></li>
                    <li><a href="/Terms&Conditions.html">Terms &amp; Conditions</a></li>
                </ul>
            </div>
            </div>

            <div>
                <h5 style={{marginTop: '1rem'}}>Opening Hours</h5>
                <p>Mon to Fri 7am to 6pm, Sat 8am to 5pm, closed Sundays</p>
            </div>

        </footer>
    )
}