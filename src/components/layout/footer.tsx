import React from "react";
import {
    Facebook,
    Instagram,
    PhoneCall,
    Twitter,
    Phone,
    Mail,
    LocateIcon,
} from "lucide-react";
import Link from "next/link";

const Footer: React.FC = () => {
    // Dummy data for the footer
    const address = "Adda Plot, Lahore, Pakistan";
    const email = "Mhengineerings.info@gmail.com";
    const phone = "+92-3126336271";
    const socialMediaLinks = [
        { name: "Facebook", url: "https://www.facebook.com/example" },
        { name: "WhatsApp", url: "https://www.whatsapp.com/example" },
        { name: "Instagram", url: "https://www.instagram.com/mh_engineers/" },
        { name: "Twitter", url: "https://www.twitter.com/example" },
        // Add more social media links here
    ];

    const quickLinks = [
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: "Projects", url: "/projects" },
        { name: "Team", url: "/team" },
        { name: "Blogs", url: "/blogs" },
        { name: "Contact", url: "/contact" },
        // Add more quick links here
    ];

    // Dummy data for the services section
    const services = [
        "Construction Management",
        "Residential Construction",
        "Commercial Construction",
        "Renovation & Remodeling",
        "Interior Design",
        // Add more services here
    ];

    return (
        <footer className="bg-gradient-to-r from-customYellow to-yellow-700 via-yellow  text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2">
                            {/* <li className=" flex items-center gap-4">
                                <Mail />
                                <a href={`mailto:${email}`}>{email}</a>
                            </li> */}
                            <li className=" flex items-center gap-4">
                                <Phone />
                                <a href={`tel:${phone}`}>{phone}</a>
                            </li>
                            <li className=" flex items-center gap-4">
                                <LocateIcon />
                                <a href={``}>{address}</a>
                            </li>
                        </ul>
                    </div>
                    {/* Subscription Form */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Subscribe</h3>
                        <form className="flex flex-col space-y-4">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="py-2 px-4 bg-white text-black rounded-lg shadow-sm focus:outline-none  focus:border-gray-300"
                            />
                            <button
                                type="submit"
                                className="py-2 px-4 bg-transparent border border-white text-white rounded-lg hover:bg-customYellow transition duration-200"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                    {/* Social Media Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                        <ul className="flex space-x-4">
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Facebook")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Facebook />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "WhatsApp")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <PhoneCall />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Instagram")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Instagram />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Twitter")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Twitter />
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Services Section */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Our Services</h3>
                        <ul className="space-y-2">
                            {services.map((service, index) => (
                                <li key={index} className="text-white">
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.url} className="text-white hover:text-gray-300">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="text-center mt-8 py-4 border-t border-gray-200">
                <p>
                    &copy; {new Date().getFullYear()} M SHAFIQUE ASSOCIATES - Architectural Design. All
                    rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
