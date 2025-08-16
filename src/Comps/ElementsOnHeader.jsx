import { motion, useAnimation } from "framer-motion";
import LastInfos from "./OnHeader/LastInfos"
import LastInfosContent from "./OnHeader/LastInfosContent"
import { useEffect } from "react";

function ElementsOnHeader() {
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            x: 0,
            transition: { duration: 2.125, ease: [1, -0.08, 0, 1.08] },
        });

    }, [controls]);
    return (
        <>
            <div className='position-absolute'>
                <motion.div className=" position-fixed"
                    style={{
                        bottom: 50,
                        right: 200,
                        zIndex: 2000,
                        maxWidth: "380px"
                    }}
                    
                    
                >
                    <LastInfos />
                    <LastInfosContent />
                </motion.div>
            </div>
        </>
    )
}
export default ElementsOnHeader