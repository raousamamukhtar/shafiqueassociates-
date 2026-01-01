"use client"
import Image from "next/image";
import React from "react";


const WhatsAppButton: React.FC = () => {
    const phoneNumber = "1234567890"; // Replace with your WhatsApp number

    const handleClick = () => {
        const url = `https://api.whatsapp.com/send?phone=${phoneNumber}`;
        window.open(url, "_blank");
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-8 right-10 shadow-xl animate-bounce"
        >
            <Image src={"/logoo.png"} alt={"whatsapp"} width={40} height={40} className="bg-white rounded-full" />
        </button>
    );
};

export default WhatsAppButton;
