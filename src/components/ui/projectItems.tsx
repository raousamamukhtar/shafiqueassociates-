import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getProjectData } from "@/utils/mock/mock";

const ProjectCard = ({ image, projectTitle, placeName, slug }: any) => {
    return (
        <>
            {/* Your existing content */}

            <div className="group relative cursor-pointer  overflow-hidden rounded-lg shadow-lg transition-shadow hover:shadow-xl">
                <div className="w-[100px] h-[200px] overflow-hidden">
                    <Image
                        src={image}
                        alt="project"
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-150"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/70 group-hover:via-black/60 group-hover:to-black/70"></div>
                <div className="absolute inset-0 flex translate-y-[50%] flex-col items-center justify-center  text-center transition-all duration-500  group-hover:translate-y-0">
                    <h1 className="font-dmserif text-3xl font-bold text-white">
                        {projectTitle}
                    </h1>
                    <p className="mb-3 text-lg italic text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {placeName}
                    </p>
                    <button className="rounded-full bg-gradient-to-r from-customYellow to-yellow-700 via-yellow py-2 px-3.5 font-com text-sm capitalize text-white shadow shadow-black/60 hover:bg-neutral-800 hover:shadow-black/70 hover:scale-105">
                        <Link href={`/projects/${slug}`}>View</Link>
                    </button>
                </div>
            </div>
        </>
    );
};

export default function ProjectsItems() {
    const [isLoading, setIsLoading] = useState(true); // Add isLoading state
    const [data, setData] = useState([
        {
            projectTitle: "",
            placeName: "",
            slug: "",
            image: "",
            // titleTeam: "",
            // TeamMembers: [{ memberName: "", position: "", memberImage: "" }],
        },
    ]);

    useEffect(() => {
        getData(); // Default category set to "Residential"
    }, []);

    const getData = async () => {
        try {
            setIsLoading(true); // Set isLoading to true before fetching data
            const blogsData = await getProjectData();
            setData(blogsData);
            setIsLoading(false); // Set isLoading to false after data is fetched
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false); // Set isLoading to false even if there's an error
        }
    };
    return (
        <>
            {isLoading ? (
                // Show the loader while data is being fetched
                <div className="fixed inset-0 flex justify-center items-center z-50 bg-gray-100 bg-opacity-100">
                    <motion.div
                        className="  border-customYellow border-solid rounded-full h-12 w-12"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    ></motion.div>
                </div>
            ) : (
                <div
                    className={`flex flex-col lg:py-8  bg-gray-100 lg:px-4" id="projects`}
                >
                    {/* <h1 className="text-2xl text-neutral-700 dark:shadow-black/30 font-semibold pl-8 pb-4 after:mt-1 after:block after:h-1 after:w-20 after:bg-customYellow">
        MY Projects
      </h1> */}
                    <div className="  ">
                        <div className=" grid lg:grid-cols-3 grid-cols-1 gap-6 mb-4 lg:mx-20 mx-8">
                            {data.map((project, index) => (
                                <motion.div
                                    animate={{
                                        scale: 1.05,
                                        y: -10,
                                        boxShadow: "0px 5px 20px rgba(0, 0, 0, 0.2)",
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="project-card"
                                    key={index}
                                >
                                    <ProjectCard key={index} {...project} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
