export default function Nav({classN, closeNav, showNav}) {
    return (
        <nav className={classN}>
            <button type="button" id="mobile-nav-close" aria-label="Close navigation" onClick={closeNav}>&times;</button>
            <ul>
                <li><a href="/#services" onClick={closeNav}>Services</a></li>
                <li><a href="/#reviews" onClick={closeNav}>Reviews</a></li>
                <li><a href="/#find-us" onClick={closeNav}>Find Us</a></li>
            </ul>
        </nav>
    );
}