"use client";
import React from "react";
import { motion } from "framer-motion";

type Testimonial = {
    text: string;
    image: string;
    name: string;
    role: string;
};

export const TestimonialsColumn = (props: {
    className?: string;
    testimonials: Testimonial[];
    duration?: number;
}) => {
    return (
        <div className={props.className}>
            <motion.div
                animate={{
                    translateY: "-50%",
                }}
                transition={{
                    duration: props.duration || 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6"
            >
                {[
                    ...new Array(2).fill(0).map((_, index) => (
                        <React.Fragment key={index}>
                            {props.testimonials.map(({ text, image, name, role }, i) => (
                                <div className="p-6 rounded-3xl border border-black/10 bg-black/[0.02] shadow-xl max-w-sm w-full backdrop-blur-sm hover:bg-black/[0.04] transition-colors" key={i}>
                                    <div className="text-black/70 text-[15px] font-medium leading-relaxed mb-6">"{text}"</div>
                                    <div className="flex items-center gap-4">
                                        <img
                                            width={40}
                                            height={40}
                                            src={image}
                                            alt={name}
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                        <div className="flex flex-col">
                                            <div className="font-bold text-black text-[13px]">{name}</div>
                                            <div className="font-medium text-black/50 text-xs mt-0.5">{role}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </React.Fragment>
                    )),
                ]}
            </motion.div>
        </div>
    );
};
