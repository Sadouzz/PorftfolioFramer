import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export default function Rect5() {
    const controls = useAnimation();

    useEffect(() => {
        const sequence = async () => {
            

            await controls.start({
                height: "0vh",
                top: "-10px",
                transition: { duration: 2.5, ease: [1, -0.08, 0, 1.08] },
                display: "none"
            });
        };

        sequence();
    }, [controls]);

    return (
        <motion.div
            initial={{ height: "100vh", display: "block" }}
            animate={controls}
            style={{
                width: "23.75%",
                position: "fixed",
                top: 0,
                left: "73.75%",
                zIndex: 2000,
                border: "2px solid"
            }}
            className="bg-purple border-1 border-darkBlue"
        />
    );
}
