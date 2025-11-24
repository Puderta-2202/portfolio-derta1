import React from "react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { usePersonalInfo, useSocialLinks } from "../hooks/usePortfolio";

export function Hero() {
    const { data: personalInfo, loading: personalLoading } = usePersonalInfo();
    const { data: socialLinks, loading: socialLoading } = useSocialLinks();

    const scrollToAbout = () => {
        const element = document.querySelector("#about");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Loading state
    if (personalLoading || socialLoading) {
        return (
            <section
                id="home"
                className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                            <div className="h-16 bg-gray-200 rounded w-96 mx-auto mb-6"></div>
                            <div className="h-24 bg-gray-200 rounded w-full max-w-2xl mx-auto"></div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const getSocialIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case "github":
                return <Github className="w-5 h-5 text-gray-700" />;
            case "linkedin":
                return <Linkedin className="w-5 h-5 text-gray-700" />;
            case "email":
            case "mail":
                return <Mail className="w-5 h-5 text-gray-700" />;
            default:
                return <Mail className="w-5 h-5 text-gray-700" />;
        }
    };

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center lg:text-left"
                    >
                        <div className="mb-4">
                            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm">
                                Selamat datang di portfolio saya
                            </span>
                        </div>

                        <h1 className="text-4xl lg:text-6xl mb-6 text-gray-900 leading-tight">
                            Halo, saya <br />
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                {personalInfo?.name || "Developer"}
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            {personalInfo?.intro_text ||
                                "Passionate full-stack developer dengan pengalaman dalam membangun aplikasi web modern menggunakan React, Laravel, dan teknologi terkini lainnya."}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Button
                                size="lg"
                                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all duration-200"
                            >
                                Lihat Proyek Saya
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                                Hubungi Saya
                            </Button>
                        </div>

                        {/* Social Links */}
                        <div className="flex justify-center lg:justify-start space-x-4">
                            {socialLinks
                                ?.filter((link) => link.is_active)
                                .map((social, index) => (
                                    <a
                                        key={social.id}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                                        title={social.platform}
                                    >
                                        {getSocialIcon(social.platform)}
                                    </a>
                                ))}
                        </div>
                    </motion.div>

                    {/* Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-blue-200 to-purple-200 rounded-3xl transform rotate-6"></div>
                            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
                                <ImageWithFallback
                                    src={
                                        personalInfo?.hero_image ||
                                        "https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3MjQxMTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                    }
                                    alt={
                                        personalInfo?.name ||
                                        "Professional workspace"
                                    }
                                    className="w-full h-96 object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Down Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex justify-center mt-16"
                >
                    <button
                        onClick={scrollToAbout}
                        className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition-colors duration-200"
                    >
                        <span className="text-sm mb-2">Scroll ke bawah</span>
                        <ArrowDown className="w-6 h-6 animate-bounce" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
