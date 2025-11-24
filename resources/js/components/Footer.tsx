import React from "react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import {
    Github,
    Linkedin,
    Twitter,
    Mail,
    Phone,
    MapPin,
    Heart,
    ArrowUp,
} from "lucide-react";

export function Footer() {
    const quickLinks = [
        { label: "Beranda", href: "#home" },
        { label: "Tentang", href: "#about" },
        { label: "Keahlian", href: "#skills" },
        { label: "Proyek", href: "#projects" },
        { label: "Pengalaman", href: "#experience" },
        { label: "Kontak", href: "#contact" },
    ];

    const services = [
        "Web Development",
        "Mobile App Development",
        "UI/UX Design",
        "E-Commerce Solutions",
        "API Development",
        "Database Design",
        "Cloud Deployment",
        "Technical Consulting",
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Brand & Description */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center mb-6">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white">P</span>
                                </div>
                                <span className="ml-3 text-xl">Portfolio</span>
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                Full-stack developer passionate tentang
                                menciptakan solusi digital inovatif yang
                                memberikan impact positif bagi bisnis dan
                                pengguna.
                            </p>
                            <div className="flex space-x-4">
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    <Github className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    <Mail className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg mb-6">Quick Links</h4>
                            <ul className="space-y-3">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <button
                                            onClick={() =>
                                                scrollToSection(link.href)
                                            }
                                            className="text-gray-300 hover:text-white transition-colors duration-200 text-left"
                                        >
                                            {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="text-lg mb-6">Layanan</h4>
                            <ul className="space-y-3">
                                {services.slice(0, 6).map((service, index) => (
                                    <li key={index} className="text-gray-300">
                                        {service}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-lg mb-6">Kontak</h4>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <Mail className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-white">
                                            developer@email.com
                                        </p>
                                        <p className="text-gray-300 text-sm">
                                            Email untuk project inquiry
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Phone className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-white">
                                            +62 812-3456-7890
                                        </p>
                                        <p className="text-gray-300 text-sm">
                                            Available weekdays 9AM-6PM
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-white">
                                            Jakarta, Indonesia
                                        </p>
                                        <p className="text-gray-300 text-sm">
                                            Open for remote work
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Call to Action */}
                            <div className="mt-6">
                                <Button
                                    onClick={() => scrollToSection("#contact")}
                                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all duration-200"
                                >
                                    Hubungi Sekarang
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <Separator className="bg-gray-700" />

                {/* Bottom Footer */}
                <div className="py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="flex items-center text-gray-300 mb-4 md:mb-0">
                            <span>© 2024 Portfolio. Made with</span>
                            <Heart className="w-4 h-4 text-red-500 mx-2" />
                            <span>by Developer</span>
                        </div>

                        <div className="flex items-center space-x-6">
                            <a
                                href="#"
                                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#"
                                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                            >
                                Terms of Service
                            </a>
                            <button
                                onClick={scrollToTop}
                                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200"
                                title="Scroll to top"
                            >
                                <ArrowUp className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
