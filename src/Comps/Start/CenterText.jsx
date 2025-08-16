import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export default function CenterText() {
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            scale: 4,
            color: "#ffffff",
            WebkitTextStrokeWidth: "0px",
            transition: { duration: 2.5, ease: [0.7, -0.4, 0, 1] },
        });

        setTimeout(() => {
            controls.start({
                scale: 10,
                color: "rgba(255, 255, 255, 0)",
                WebkitTextStrokeWidth: "0.1px",
                transition: { duration: 2.5, ease: [1, -0.08, 0, 1.08] },
            });
        }, 2500);

        setTimeout(() => {
            controls.start({
                scale: 4,
                color: "#ffffff",
                WebkitTextStrokeWidth: "0px",
                transition: { duration: 2.5, ease: [1, 0, 0, 1] },
            });
        }, 5000);
    }, [controls]);

    return (
        <motion.div
            className="heroTitle"
            initial={{ scale: 2, color: "#ffffff", WebkitTextStrokeWidth: "0px" }}
            animate={controls}
            style={{
                fontWeight: "bold",
                textTransform: "uppercase",
                textAlign: "center",
                WebkitTextStrokeColor: "white",
                WebkitTextStrokeStyle: "solid",
                zIndex: "10",
            }}
        >
            OUSMAN SADJO
        </motion.div>
    );
}
