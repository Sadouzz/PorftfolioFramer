import { motion, useAnimation } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import logo from '../assets/Logo.png';
import { useState, useEffect } from "react";
import ElementsOnHeader from "./ElementsOnHeader";

function HeaderNotFixed({ toggleSidebar, headerGoTop, setHeaderOnHomePosition, unSetHeaderOnHomePosition, boolHeader }) {
    const controls = useAnimation();
    const controlsH2 = useAnimation();
    const controlsNav = useAnimation();
    useEffect(() => {
        controls.start({
            x: 200,
            transition: { duration: 2.25, ease: [1, -0.08, 0, 1.08] },
        });
        setTimeout(() => {
            controls.start({
                x: 0,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2000);

    }, [controls]);

    useEffect(() => {
        controlsH2.start({
            x: -200,
            transition: { duration: 2.25, ease: [1, -0.08, 0, 1.08] },
        });
        setTimeout(() => {
            controlsH2.start({
                x: 0,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2000);

    }, [controlsH2]);

    useEffect(() => {
        controlsNav.start({
            y: 200,
            transition: { duration: 2.25, ease: [1, -0.08, 0, 1.08] },
        });
        setTimeout(() => {
            controlsNav.start({
                y: 0,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2000);

    }, [controlsNav]);
    return (
        <header className={`${boolHeader ? 'fixed-top d-flex align-items-center header-top' : ''} header py-4 px-3 w-100 overflow-hidden`} id="header">
            <div className={`${boolHeader ? 'd-flex align-items-center justify-content-between' : ''} w-100 container`} >
                {/* Logo et bouton sidebar */}
                <motion.div
                    {...(!boolHeader && {
                        initial: {x: 500 },
                        animate: controls 
                    })}
                    className="d-flex align-items-center"
                >
                    <Link to="/" onClick={setHeaderOnHomePosition} className="logo d-flex align-items-center text-decoration-none m-0">
                        <img src={logo} alt="Logo" className="me-2" style={{ height: '50px' }} />
                        <h1 className={`${boolHeader ? 'text-light' : ' '} text-light  fw-bold text-nowrap`}>Ousman SADJO</h1>
                    </Link>
                    <i
                        className="bi bi-list fs-4 text-primary ms-3 mobile-nav-toggle d-lg-none d-sm-block d-block"
                        onClick={toggleSidebar}
                        style={{ cursor: 'pointer' }}
                    ></i>
                </motion.div>
                <motion.h2
                    initial={{ x: -500 }}
                    animate={controlsH2}
                    className="mt-3 text-light fs-6 fs-lg-4">Je suis un <span>Développeur de jeux indépendants</span>, et <span>Développeur Web</span> originaire du Cameroun</motion.h2>


                {/* Navigation */}
                <motion.nav
                    {...(!boolHeader && {
                        initial: { y: 500 },
                        animate: controlsNav
                    })}
                    className={`${boolHeader ? 'text-light' : 'mt-4'} header-nav d-none d-lg-block`}  >
                    <ul className="d-flex align-items-center list-unstyled mb-0">
                        <li className="nav-item">
                            <NavLink to='/' onClick={setHeaderOnHomePosition} className="text-decoration-none text-light">
                                Accueil
                            </NavLink>
                            {/* <i onClick={headerGoTop} style={{ cursor: 'pointer' }}></i> */}
                        </li>
                        <li className="nav-item ms-4">
                            <NavLink to='/about' onClick={unSetHeaderOnHomePosition} className="text-decoration-none text-light">
                                A propos
                            </NavLink>
                            {/* <i onClick={headerGoTop} style={{ cursor: 'pointer' }}></i> */}
                        </li>
                        <li className="nav-item ms-4">
                            <NavLink href="" className="text-decoration-none text-light">Résumé</NavLink>
                        </li>
                        <li className="nav-item ms-4">
                            <NavLink href="" className="text-decoration-none text-light">Services</NavLink>
                        </li>
                        <li className="nav-item ms-4">
                            <NavLink href="" className="text-decoration-none text-light">Portfolio</NavLink>
                        </li>
                        <li className="nav-item ms-4">
                            <NavLink href="" className="text-decoration-none text-light">Contact</NavLink>
                        </li>


                    </ul>
                </motion.nav>
                <motion.div {...(boolHeader && {
                    initial: { y: 500 },
                    animate: controlsNav
                })}
                    className={`${boolHeader ? 'd-none' : 'd-flex'}  mt-3 social-links`}>
                    <motion.a drag href="https://www.instagram.com/ousman_sadjo" target="_blank" className="text-decoration-none"><i class="fa-brands fa-instagram"></i></motion.a>
                    <a href="https://x.com/sadouzz0" target="_blank" className="text-decoration-none"><i class="fa-brands fa-x-twitter"></i></a>
                    <a href="https://www.linkedin.com/in/ousman-sadjo-b01ba328a/" target="_blank" className="text-decoration-none"><i class="fa-brands fa-linkedin"
                        target="_blank"></i></a>
                    <a href="https://www.facebook.com/ousman.sadjo.77" target="_blank" className="text-decoration-none"><i class="fa-brands fa-facebook"></i></a>
                    <a href="https://github.com/Sadouzz" target="_blank" className="text-decoration-none"><i class="fa-brands fa-github"></i></a>
                </motion.div>
            </div>

            {!boolHeader && <ElementsOnHeader/>}
        </header >
    );
}

export default HeaderNotFixed;