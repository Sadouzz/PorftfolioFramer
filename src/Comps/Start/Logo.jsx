import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import logo from '../../assets/Logo.png';

export default function LogoAnimation() {
    const controls = useAnimation();

    useEffect(() => {
        const animateLogo = async () => {
            await controls.start({
                y: '-110vh', // Monte jusqu'au bord supérieur de l'écran
                transition: {
                    duration: 2,
                    ease: [1, -0.08, 0, 1.08]
                },
                display: "none"
            });
        };

        animateLogo();
    }, [controls]);

    return (
        <motion.div
            initial={{ y: 0 }}
             animate={controls}
            style={{
                position: "fixed",
                zIndex: 2001,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <img
                src={logo}
                alt="Logo"
                style={{
                    maxWidth: "150px",
                    height: "auto",
                }}
            />
        </motion.div>
    );
}