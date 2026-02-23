import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
    children: ReactNode;
    delay?: number;
}

export const FadeInSection = ({ children, delay = 0.2 }: Props) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
};
