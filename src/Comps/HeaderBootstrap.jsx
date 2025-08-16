import { Link } from "react-router-dom";
import logo from '../assets/Logo.png';

function HeaderBootstrap({ toggleSidebar }) {
    return (
        <header className="header fixed-top d-flex align-items-center bg-white shadow-sm py-2 px-3 w-100">
            <div className="d-flex align-items-center justify-content-between w-100">
                {/* Logo et bouton sidebar */}
                <div className="d-flex align-items-center">
                    <Link to="/" className="logo d-flex align-items-center text-decoration-none">
                        <img src={logo} alt="Logo" className="me-2" style={{ height: '30px' }} />
                        <span className="d-none d-lg-block fw-bold text-dark">Sadouzz</span>
                    </Link>
                    <i
                        className="bi bi-list fs-4 text-primary ms-3 "
                        onClick={toggleSidebar}
                        style={{ cursor: 'pointer' }}
                    ></i>
                </div>

                {/* Barre de recherche (visible sur desktop) */}
                <div className="d-none d-lg-flex mx-3 flex-grow-1">
                    <form className="input-group" style={{ maxWidth: '400px' }}>
                        <input
                            type="text"
                            className="form-control border-end-0"
                            placeholder="Rechercher..."
                            aria-label="Search"
                        />
                        <button className="btn btn-outline-secondary border-start-0" type="submit">
                            <i className="bi bi-search"></i>
                        </button>
                    </form>
                </div>

                {/* Navigation */}
                <nav className="header-nav ms-auto">
                    <ul className="d-flex align-items-center list-unstyled mb-0">
                        {/* Bouton recherche mobile */}
                        <li className="nav-item d-lg-none me-2">
                            <button
                                className="btn btn-link nav-link p-0 text-dark"
                                data-bs-toggle="collapse"
                                data-bs-target="#mobileSearch"
                            >
                                <i className="bi bi-search fs-5"></i>
                            </button>
                        </li>

                        {/* Notifications */}
                        <li className="nav-item dropdown me-3">
                            <button
                                className="btn btn-link nav-link p-0 position-relative text-dark"
                                data-bs-toggle="dropdown"
                            >
                                <i className="bi bi-bell fs-5"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                                    4
                                </span>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end p-0" style={{ width: '300px' }}>
                                <li className="dropdown-header p-3 d-flex justify-content-between align-items-center">
                                    <span>4 nouvelles notifications</span>
                                    <a href="#" className="badge bg-primary text-decoration-none">Voir tout</a>
                                </li>
                                <li><hr className="dropdown-divider m-0" /></li>
                                {[1, 2, 3].map(i => (
                                    <li key={i}>
                                        <a className="dropdown-item p-3" href="#">
                                            <div className="d-flex">
                                                <i className="bi bi-exclamation-circle text-warning me-2"></i>
                                                <div>
                                                    <h6 className="mb-1">Notification {i}</h6>
                                                    <p className="small text-muted mb-0">Description de la notification</p>
                                                    <small className="text-muted">30 min ago</small>
                                                </div>
                                            </div>
                                        </a>
                                    </li>
                                ))}
                                <li className="dropdown-footer text-center py-2">
                                    <a href="#" className="text-decoration-none">Voir toutes</a>
                                </li>
                            </ul>
                        </li>

                        {/* Profile */}
                        <li className="nav-item dropdown">
                            <button
                                className="btn btn-link nav-link p-0 d-flex align-items-center text-dark text-decoration-none"
                                data-bs-toggle="dropdown"
                            >
                                <img
                                    src="assets/img/profile-img.jpg"
                                    alt="Profile"
                                    className="rounded-circle me-2"
                                    style={{ width: '36px', height: '36px', objectFit: 'cover' }}
                                />
                                <span className="d-none d-md-block">K. Anderson</span>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end p-2">
                                <li className="dropdown-header px-3 py-2">
                                    <h6 className="mb-0">Kevin Anderson</h6>
                                    <small>Web Designer</small>
                                </li>
                                <li><hr className="dropdown-divider m-0" /></li>
                                <li>
                                    <a className="dropdown-item d-flex align-items-center py-2" href="#">
                                        <i className="bi bi-person me-2"></i>
                                        <span>Mon profil</span>
                                    </a>
                                </li>
                                <li>
                                    <a className="dropdown-item d-flex align-items-center py-2" href="#">
                                        <i className="bi bi-gear me-2"></i>
                                        <span>Paramètres</span>
                                    </a>
                                </li>
                                <li>
                                    <a className="dropdown-item d-flex align-items-center py-2" href="#">
                                        <i className="bi bi-question-circle me-2"></i>
                                        <span>Aide</span>
                                    </a>
                                </li>
                                <li><hr className="dropdown-divider m-0" /></li>
                                <li>
                                    <a className="dropdown-item d-flex align-items-center py-2" href="#">
                                        <i className="bi bi-box-arrow-right me-2"></i>
                                        <span>Déconnexion</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </nav>
            </div>

            {/* Barre de recherche mobile (collapsible) */}
            <div id="mobileSearch" className="collapse w-100 px-3">
                <form className="input-group my-2">
                    <input
                        type="text"
                        className="form-control border-end-0"
                        placeholder="Rechercher..."
                        aria-label="Search"
                    />
                    <button className="btn btn-outline-secondary border-start-0" type="submit">
                        <i className="bi bi-search"></i>
                    </button>
                </form>
            </div>
        </header>
    );
}

export default HeaderBootstrap;