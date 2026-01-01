import React, { useState, useEffect } from "react";
import Image from "next/image";
import anime from "animejs";

const SplashScreen = ({ finishLoading }: any) => {
    const [isMounted, setIsMounted] = useState(false);

    const animate = () => {
        const loader = anime.timeline({
            complete: () => finishLoading(),
        });

        loader.add({
            targets: "#logo",
            scale: [
                { value: 1 }, // Initial scale
                { value: 1.5, duration: 1000 }, // Zoom in to 1.5 times its original size
                { value: 1, duration: 1000 }, // Zoom back to its original size
            ],
            easing: "easeInOutSine",
            loop: true, // Loop the animation
            autoplay: true, // Start the animation immediately
        });

        loader.add({
            targets: "#text",
            opacity: [0, 1], // Animate opacity from 0 to 1
            translateY: [20, 0], // Animate translation along the Y-axis from 20px to 0px
            duration: 1000, // Animation duration
            easing: "easeInOutSine",
            autoplay: true, // Start the animation immediately
            offset: "-=500", // Offset the animation start time to delay it
        });
    };

    useEffect(() => {
        const timeout = setTimeout(() => setIsMounted(true), 20);
        animate();
        return () => clearTimeout(timeout);
    });

    return (
        <div className="flex flex-col h-screen items-center justify-center bg-white">
            <Image id="logo" src="/bglogo.png" alt="logo" width={150} height={150} />
            <p
                id="text"
                className=" text-customYellow mt-8 text-sm"
                style={{ opacity: 0, transform: "translateY(20px)" }}
            >
                M SHAFIQUE ASSOCIATES
                <br />
                <span className="text-xs text-gray-600">ARCHITECTURAL DESIGN</span>
            </p>
        </div>
    );
};

export default SplashScreen;
