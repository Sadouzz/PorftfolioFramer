import { motion, useAnimation } from "framer-motion";
import logo from '../assets/Logo.png'
function About() {
    return (
        <>
            <>
                <main id="main" className="main  container-fluid ">

                    <div className="container bg-darkBlue text-light mt-4 px-5 py-3">
                        <div class="section-title">
                            <h2 className='text-uppercase'>A propos</h2>
                            <p className='text-uppercase'>A propos de moi</p>
                        </div>

                        <div class="row">
                            <div class="col-lg-4" data-aos="fade-right">
                                <img src={logo} class="img-fluid" alt="" />
                            </div>
                            <div class="col-lg-8 pt-4 pt-lg-0 content" data-aos="fade-left">
                                <h3>DEVELOPPEUR LOGICIEL &amp; DEVELOPPEUR WEB</h3>
                                <p class="fst-italic">
                                    Je suis développeur de logiciels, spécialisé dans la création de sites Web et d'applications.
                                </p>
                                <div class="row">
                                    <div class="col-lg-6">
                                        <ul>
                                            <li><i class="bi bi-chevron-right"></i> <strong>Phone:</strong> <span>+221 77 285 14 51</span></li>
                                            <li><i class="bi bi-chevron-right"></i> <strong>Ville:</strong> <span>Dakar, Sénégal</span></li>
                                            <li><i class="bi bi-chevron-right"></i> <strong>Email:</strong> <span>ousmansadjo0@gmail.com</span></li>
                                        </ul>
                                    </div>
                                    <div class="col-lg-6">
                                        <ul>
                                            <li><i class="bi bi-chevron-right"></i> <strong>Diplôme:</strong> <span>Licence(en cours)</span></li>
                                            <li><i class="bi bi-chevron-right"></i> <strong>Freelance:</strong> <span>Pas disponible</span></li>
                                        </ul>
                                    </div>
                                </div>
                                <p>
                                    En tant que passionné, je me distingue par ma créativité audacieuse et ma
                                    résolution tenace des défis. Mon parcours diversifié reflète ma capacité à innover et à
                                    exceller dans des contextes variés. Porté par une passion inébranlable, je crée des
                                    solutions impactantes et laisse ma marque distinctive dans chaque projet entrepris.
                                </p>
                            </div>
                        </div>

                        <div class="counts container-fluid">

                            <div class="row">

                                <div class="col-lg-3 col-md-6">
                                    <motion.div
                                        drag
                                        whileHover={{
                                            scale: 1.1,
                                        }}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        class="count-box w-100 position-relative text-center bg-purple p-4">
                                        <i class="bi bi-emoji-smile"></i>
                                        <span data-purecounter-start="0" data-purecounter-end="/" data-purecounter-duration="1"
                                            class="purecounter">5</span>
                                        <p cl>Clients Satisfaits</p>
                                    </motion.div>
                                </div>

                                <div class="col-lg-3 col-md-6 mt-5 mt-md-0">
                                    <motion.div class="count-box w-100 position-relative text-center  bg-purple p-4" initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}>
                                        <i class="bi bi-journal-richtext"></i>
                                        <span data-purecounter-start="0" data-purecounter-end="2" data-purecounter-duration="1"
                                            class="purecounter">10</span>
                                        <p>Projets</p>
                                    </motion.div>
                                </div>

                                <div class="col-lg-3 col-md-6 mt-5 mt-lg-0">
                                    <motion.div class="count-box w-100 position-relative text-center  bg-purple p-4"
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{
                                            duration: 2,
                                            ease: "easeInOut",
                                            times: [0, 0.2, 0.5, 0.8, 1],
                                            repeat: Infinity,
                                            repeatDelay: 1,
                                        }}>
                                        <i class="bi bi-headset"></i>
                                        <span data-purecounter-start="0" data-purecounter-end="/" data-purecounter-duration="1"
                                            class="purecounter">500</span>
                                        <p>Heures d'Assistance</p>
                                    </motion.div>
                                </div>

                                <div class="col-lg-3 col-md-6 mt-5 mt-lg-0">
                                    <div class="count-box w-100 position-relative text-center  bg-purple p-4">
                                        <i class="bi bi-award"></i>
                                        <span data-purecounter-start="0" data-purecounter-end="/" data-purecounter-duration="1"
                                            class="purecounter">500</span>
                                        <p>Trophées</p>
                                    </div>
                                </div>

                            </div>

                        </div>
                        <div class="skills container">

                            <div class="section-title">
                                <h2>Compétences</h2>
                            </div>

                            <div class="row skills-content">
                                <div class="row">
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-html5"></i>
                                            <h3>HTML</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-css3-alt"></i>
                                            <h3>CSS</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-js"></i>
                                            <h3>JavaScript</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-java"></i>
                                            <h3>Java</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="ri-file-list-3-line"></i>
                                            <h3>C#</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="ri-file-list-3-line"></i>
                                            <h3>Spring Boot</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-python"></i>
                                            <h3>Python</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-wordpress"></i>
                                            <h3>WordPress / CMS</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-react"></i>
                                            <h3>React</h3>
                                        </div>
                                    </div>
                                    <div class="col-lg-3 col-md-4 mt-4">
                                        <div class="icon-box">
                                            <i class="fa-brands fa-unity"></i>
                                            <h3>Unity Development</h3>
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </main>
            </>
        </>
    )
} export default About