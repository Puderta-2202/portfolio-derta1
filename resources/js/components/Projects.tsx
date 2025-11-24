import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Github, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useProjects, useProjectCategories } from "../hooks/usePortfolio";
import React from "react";

export function Projects() {
    const [selectedCategory, setSelectedCategory] = React.useState("All");
    const { data: projectCategories } = useProjectCategories();
    const { projects, loading, error } = useProjects({
        category: selectedCategory === "All" ? undefined : selectedCategory,
        per_page: 6,
    });

    // ---- Loading Skeleton
    if (loading) {
        return (
            <section id="projects" className="py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-52 bg-gray-200 rounded-lg mb-4"></div>
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ---- Mock (fallback bila API kosong)
    const mockProjects = [
        {
            id: 1,
            title: "E-Library DLH",
            description:
                "Sistem arsip surat masuk/keluar DLH berbasis Laravel + React.",
            image: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1080&auto=format&fit=crop",
            technologies: ["Laravel", "React", "MySQL", "Tailwind", "Sanctum"],
            category: "Web Application",
            status: "completed",
            github_url: "#",
            live_url: "#",
        },
        {
            id: 2,
            title: "Personal Portfolio",
            description: "Portfolio modern dengan React + Vite + Tailwind.",
            image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1080&auto=format&fit=crop",
            technologies: ["React", "TypeScript", "Vite", "Tailwind"],
            category: "Web Application",
            status: "completed",
            github_url: "#",
            live_url: "#",
        },
        {
            id: 3,
            title: "Bus Ticket App",
            description:
                "Prototype pemesanan tiket bus (Flutter + Laravel API).",
            image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1080&auto=format&fit=crop",
            technologies: ["Flutter", "Laravel", "REST API"],
            category: "Mobile Application",
            status: "in_progress",
            github_url: "#",
            live_url: "#",
        },
    ];

    // ---- Kategori (API → string[]/obj[]; fallback ke mock)
    const categoryNames: string[] = (Array.isArray(projectCategories) &&
        projectCategories.map((c: any) => c?.name ?? c)) || [
        "All",
        "Web Application",
        "Mobile Application",
        "UI/UX",
    ];

    // ---- Data proyek untuk ditampilkan
    const displayProjects: any[] =
        Array.isArray(projects?.data) && projects!.data.length > 0
            ? (projects!.data as any[])
            : mockProjects;

    return (
        <section id="projects" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl mb-4 text-gray-900">
                        Portfolio Proyek
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Beberapa proyek yang telah saya kerjakan dengan berbagai
                        teknologi dan solusi inovatif
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-3 justify-center mb-12"
                >
                    {["All", ...categoryNames.filter(Boolean)].map((cat) => {
                        const label =
                            typeof cat === "string"
                                ? cat
                                : (cat as any)?.name ?? "Other";
                        const active = selectedCategory === label;
                        return (
                            <Badge
                                key={label}
                                variant={active ? "default" : "outline"}
                                className={`cursor-pointer hover:bg-blue-50 hover:border-blue-300 ${
                                    active
                                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                        : ""
                                }`}
                                onClick={() => setSelectedCategory(label)}
                            >
                                {label}
                            </Badge>
                        );
                    })}
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayProjects.map((project: any, index: number) => {
                        // ---- Normalisasi fields dari API / mock
                        const desc =
                            project.description ?? project.summary ?? "";
                        const img =
                            project.image ??
                            project.thumbnail ??
                            project.cover ??
                            "";
                        const categoryLabel =
                            typeof project.category === "string"
                                ? project.category
                                : project.category?.name ?? "Uncategorized";
                        const techs: any[] = Array.isArray(project.technologies)
                            ? project.technologies
                            : Array.isArray(project.stack)
                            ? project.stack
                            : []; // <--- FIX utama: jangan .slice di undefined

                        return (
                            <motion.div
                                key={project.id ?? index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.06,
                                }}
                                viewport={{ once: true }}
                                className="h-full"
                            >
                                <Card className="overflow-hidden h-full border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                                    {/* Thumbnail */}
                                    <div className="relative h-52 w-full overflow-hidden">
                                        <ImageWithFallback
                                            src={img}
                                            alt={project.title}
                                            className="w-full h-full object-cover"
                                        />
                                        {/* status */}
                                        <div className="absolute top-3 right-3">
                                            <Badge
                                                variant={
                                                    project.status ===
                                                    "completed"
                                                        ? "default"
                                                        : "secondary"
                                                }
                                                className={
                                                    project.status ===
                                                    "completed"
                                                        ? "bg-green-600 text-white"
                                                        : "bg-yellow-100 text-yellow-800 border border-yellow-300"
                                                }
                                            >
                                                {project.status === "completed"
                                                    ? "Completed"
                                                    : project.status ??
                                                      "In Progress"}
                                            </Badge>
                                        </div>
                                    </div>

                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg text-gray-900 line-clamp-1">
                                                {project.title}
                                            </h3>
                                            <Badge
                                                variant="outline"
                                                className="text-xs"
                                            >
                                                {categoryLabel}
                                            </Badge>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="pt-0">
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                            {desc}
                                        </p>

                                        {/* Technologies */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {techs
                                                .slice(0, 3)
                                                .map(
                                                    (
                                                        tech: any,
                                                        techIndex: number
                                                    ) => (
                                                        <Badge
                                                            key={techIndex}
                                                            variant="secondary"
                                                            className="text-xs"
                                                        >
                                                            {typeof tech ===
                                                            "string"
                                                                ? tech
                                                                : tech?.name ??
                                                                  "Tech"}
                                                        </Badge>
                                                    )
                                                )}
                                            {techs.length > 3 && (
                                                <Badge
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    +{techs.length - 3}
                                                </Badge>
                                            )}
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-2">
                                            {project.live_url && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="flex-1"
                                                    onClick={() =>
                                                        window.open(
                                                            project.live_url,
                                                            "_blank"
                                                        )
                                                    }
                                                >
                                                    <Eye className="w-4 h-4 mr-2" />
                                                    Demo
                                                </Button>
                                            )}
                                            {project.github_url && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="flex-1"
                                                    onClick={() =>
                                                        window.open(
                                                            project.github_url,
                                                            "_blank"
                                                        )
                                                    }
                                                >
                                                    <Github className="w-4 h-4 mr-2" />
                                                    GitHub
                                                </Button>
                                            )}
                                            {"id" in project && (
                                                <Button
                                                    size="sm"
                                                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                                    onClick={() =>
                                                        window.open(
                                                            `/projects/${project.id}`,
                                                            "_blank"
                                                        )
                                                    }
                                                >
                                                    <ExternalLink className="w-4 h-4 mr-2" />
                                                    Detail
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Error state (optional) */}
                {error && (
                    <div className="text-center text-red-600 mt-6">
                        Gagal memuat proyek: {String(error)}
                    </div>
                )}
            </div>
        </section>
    );
}
