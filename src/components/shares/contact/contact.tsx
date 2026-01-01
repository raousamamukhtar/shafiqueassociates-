"use client"
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Contact = () => {
    return (
        <section className="h-full">
            <div className="relative h-full overflow-hidden bg-center bg-transparent ">
                <div
                    aria-hidden="true"
                    className="absolute inset-0  bg-black opacity-40"
                />
                <div className="mx-auto max-w-2xl py-4 px-4 sm:py-32 md:px-6 lg:py-28 xl:px-8 brightness-100">
                    <div className="text-center">
                        <p className="mt-6 mb-3 text-lg leading-8 text-stone-300">
                            THANK - YOU
                        </p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="text-4xl font-bold tracking-tight text-white sm:text-7xl">
                            GET IN TOUCH
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, translateY: "10vw" }}
                            whileInView={{ opacity: 1, translateY: 0 }}
                            transition={{ duration: 0.75 }}
                            className="mt-6 text-lg leading-8 text-stone-300" >
                            M SHAFIQUE ASSOCIATES was founded as an architectural design firm.
                            Originally focusing on providing architecture and structure
                            designing services, we have grown substantially into an
                            architectural design, engineering, construction and civil contracting company.
                        </motion.p>
                        <div className="sm:mb-8 sm:flex pt-3 sm:justify-center">
                            <div className="relative rounded-full py-1 px-3 text-sm leading-6 text-stone-400 ring-1 ring-white/10 hover:ring-white/20">
                                Announcing our next construction blog.{" "}
                                <Link href="/blogs" className="font-semibold text-white">
                                    <span className="absolute inset-0" aria-hidden="true" />
                                    Read more <span aria-hidden="true">&rarr;</span>
                                </Link>
                            </div>
                        </div>
                        <div className="mt-10 flex items-center justify-center ">
                            <Link
                                href="/contact"
                                className="rounded-lg bg-transparent border border-white mb-8 px-20 py-2 text-sm font-semibold text-white shadow-sm hover:bg-cutomYellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
