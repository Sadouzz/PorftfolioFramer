
import { useState } from 'react'
import CenterText from '../Comps/Start/CenterText'
import Logo from '../Comps/Start/Logo'
import Rect1 from '../Comps/Start/Rect1'
import Rect2 from '../Comps/Start/Rect2'
import Rect3 from '../Comps/Start/Rect3'
import Rect4 from '../Comps/Start/Rect4'
import Titre from '../Comps/home/Titre'
import StartIntro from '../Comps/StartIntro'
function Home() {
    return (
        <>
            <StartIntro />
            <main id="main" className="main">
                <div class="container">

                    <h1><a href="index.html">Ousman SADJO</a></h1>
                    Uncomment below if you prefer to use an image logo
                    <a href="index.html" class="mr-auto"><img src="assets/img/logo.png" alt="" class="img-fluid" /></a>
                    <h2>Je suis un <span>Développeur Logiciel</span>, et <span>Développeur Web</span> originaire du Cameroun</h2>

                    <nav id="navbar" class="navbar">
                        <ul>
                            <li><a class="nav-link active" href="#header">Accueil</a></li>
                            <li><a class="nav-link" href="#about">A propos</a></li>
                            <li><a class="nav-link" href="#resume">Resume</a></li>
                            <li><a class="nav-link" href="#services">Services</a></li>
                            <li><a class="nav-link" href="#portfolio">Portfolio</a></li>
                            <li><a class="nav-link" href="#contact">Contact</a></li>
                        </ul>
                        <i class="bi bi-list mobile-nav-toggle"></i>
                    </nav>

                    <div class="social-links">
                        <a href="https://www.instagram.com/ousman_sadjo" target="_blank"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://x.com/sadouzz0"><i class="fa-brands fa-x-twitter" target="_blank"></i></a>
                        <a href="https://www.linkedin.com/in/ousman-sadjo-b01ba328a/" target="_blank"><i class="fa-brands fa-linkedin"
                            target="_blank"></i></a>
                        <a href="https://www.facebook.com/ousman.sadjo.77"><i class="fa-brands fa-facebook" target="_blank"></i></a>
                        <a href="https://github.com/Sadouzz" target="_blank"><i class="fa-brands fa-github"></i></a>
                    </div>

                    <div class="actu social-links">
                        <div class="actu-in">
                            <div class="actu-in-img">
                                <img src="assets/img/portfolio/FrenzyChase 1024 500.png" alt="" />
                            </div>
                            <div class="actu-in-text">
                                <actu-h2 id="actu-h2">Découvrez FrenzyChase, le jeu de poursuite policière infinie.</actu-h2>
                                <p>Explorez l'excitation de la traque et de l'évasion avec notre jeu de poursuite policière sur mobile. Echappez aux flic intrépides et dérapez à travers des rues dynamiques.</p>
                                <div>
                                    <a id="moreOnFrenzyChaseHome" href="frenzyChaseDetails.html" data-gallery="portfolioDetailsGallery" data-glightbox="type: external"
                                        class="portfolio-details-lightbox" title="FrenzyChase Details"><i class="bi bi-chevron-right"></i></a>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}
export default Home