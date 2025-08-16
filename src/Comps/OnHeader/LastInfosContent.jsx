import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import logo from '../../assets/Logo.png';

export default function LastInfosContent() {
    const controls = useAnimation();
    const controlsSection = useAnimation();

    useEffect(() => {
        controls.start({
            x: 200,
            transition: { duration: 2.25, ease: [1, -0.08, 0, 1.08] },
        });
        
        setTimeout(() => {
            controls.start({
                x: 0,
                opacity: 1,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
            controlsSection.start({
                opacity: 1,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2000);

    }, [controls, controlsSection]);

    return (
        <motion.div
            initial={{ x: 500}}
            animate={controls}
            className="text-uppercase text-center text-light d-flex align-items-stretch"
        >
            <div className="col-3 p-0">
                <div
                    style={{
                        backgroundImage: `url(${logo})`,
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                        height: '100%',

                    }} className="bg-black">

                </div>
            </div>

            <motion.div
                className="col-9 d-flex flex-column rounded-end-2 text-start py-1 ps-2 bg-yellow"
                initial={{ opacity: 0 }}
                animate={controlsSection}
            >
                <h4 className="anton m-0">FRENZYCHASE</h4>
                <p>Jeu invité au Game Development World Championship</p>
            </motion.div>
        </motion.div>


    );
}
