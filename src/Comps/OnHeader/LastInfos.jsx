import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export default function LastInfos() {
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            x: -200,
            opacity: 1,
            transition: { duration: 2.25, ease: [1, -0.08, 0, 1.08] },
        });
        setTimeout(() => {
            controls.start({
                backgroundColor: "#4E47C6",
                borderColor: "#4E47C6",
                x: 0,
                transition: { duration: 1.25, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2000);

    }, [controls]);

    return (
        <motion.div
            initial={{ x: -500, opacity: 0, border: "2px solid white", backgroundColor: "rgba(0,0,0,0)" }}
            animate={controls}
            className="text-uppercase text-center fs-3  py-2  text-light rounded-bottom-end anton"
            style={{
                maxWidth: '250px'
            }}
        >
            Dernières infos /
        </motion.div>
    );
}
