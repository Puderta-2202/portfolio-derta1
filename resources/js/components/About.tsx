import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Code, Coffee, Heart, Users } from "lucide-react";
import { motion } from "motion/react";
import { usePersonalInfo } from "../hooks/usePortfolio";

export function About() {
    const { data: personalInfo, loading } = usePersonalInfo();
    const stats = [
        {
            icon: <Code className="w-6 h-6" />,
            number: "50+",
            label: "Proyek Selesai",
        },
        {
            icon: <Coffee className="w-6 h-6" />,
            number: "1000+",
            label: "Cups of Coffee",
        },
        {
            icon: <Users className="w-6 h-6" />,
            number: "30+",
            label: "Klien Puas",
        },
        {
            icon: <Heart className="w-6 h-6" />,
            number: "5",
            label: "Tahun Pengalaman",
        },
    ];

    const interests = [
        "Web Development",
        "Mobile Apps",
        "UI/UX Design",
        "Cloud Computing",
        "Machine Learning",
        "Photography",
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl mb-4 text-gray-900">
                        Tentang Saya
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Mari berkenalan lebih dekat dengan perjalanan dan
                        passion saya dalam dunia teknologi
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                    {/* About Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl mb-6 text-gray-900">
                            Hello! Saya seorang Full-Stack Developer
                        </h3>
                        <div className="space-y-4 text-gray-600">
                            {loading ? (
                                <div className="animate-pulse space-y-4">
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                                </div>
                            ) : (
                                <div className="text-gray-600">
                                    {personalInfo?.bio ||
                                        `Dengan passion yang besar dalam teknologi, saya telah mendalami dunia 
                  pengembangan web selama lebih dari 5 tahun. Saya senang mengubah ide-ide 
                  kreatif menjadi solusi digital yang fungsional dan indah.

                  Keahlian utama saya mencakup pengembangan frontend menggunakan React, Vue.js, 
                  dan berbagai framework modern, serta backend development dengan Laravel, Node.js, 
                  dan teknologi cloud seperti AWS dan Google Cloud Platform.

                  Saya percaya bahwa kombinasi antara design yang baik dan teknologi yang tepat 
                  dapat menciptakan pengalaman user yang luar biasa. Selalu eager to learn dan 
                  mengikuti perkembangan teknologi terbaru.`}
                                </div>
                            )}
                        </div>

                        {/* Interests */}
                        <div className="mt-8">
                            <h4 className="text-lg mb-4 text-gray-900">
                                Minat & Keahlian:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest, index) => (
                                    <Badge
                                        key={index}
                                        variant="secondary"
                                        className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 hover:from-blue-200 hover:to-purple-200 transition-colors"
                                    >
                                        {interest}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* About Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative">
                            <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-blue-200 to-purple-200 rounded-2xl transform rotate-3"></div>
                            <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl">
                                <ImageWithFallback
                                    src={
                                        personalInfo?.avatar ||
                                        "https://images.unsplash.com/photo-1640109341881-1cd3eaf50909?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBzZXR1cHxlbnwxfHx8fDE3NTczMDMzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                    }
                                    alt={
                                        personalInfo?.name ||
                                        "Modern office setup"
                                    }
                                    className="w-full h-80 object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {stats.map((stat, index) => (
                        <Card
                            key={index}
                            className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            <CardContent className="p-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full mb-4">
                                    {stat.icon}
                                </div>
                                <div className="text-2xl text-gray-900 mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-600">
                                    {stat.label}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
