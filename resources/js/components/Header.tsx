import React from "react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Download } from "lucide-react";

export function Header() {
    const navItems = [
        { label: "Beranda", href: "#home" },
        { label: "Tentang", href: "#about" },
        { label: "Keahlian", href: "#skills" },
        { label: "Proyek", href: "#projects" },
        { label: "Pengalaman", href: "#experience" },
        { label: "Kontak", href: "#contact" },
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white">P</span>
                        </div>
                        <span className="ml-2 text-xl text-gray-900">
                            Portfolio
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToSection(item.href)}
                                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Download CV Button */}
                    <div className="hidden md:flex items-center">
                        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all duration-200">
                            <Download className="w-4 h-4 mr-2" />
                            Download CV
                        </Button>
                    </div>

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild className="md:hidden">
                            <Button variant="ghost" size="icon">
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-80">
                            <div className="mt-8">
                                <nav className="flex flex-col space-y-4">
                                    {navItems.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() =>
                                                scrollToSection(item.href)
                                            }
                                            className="text-left text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2"
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                    <Button className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                        <Download className="w-4 h-4 mr-2" />
                                        Download CV
                                    </Button>
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
