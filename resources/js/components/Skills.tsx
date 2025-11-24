import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import {
    Code,
    Database,
    Cloud,
    Smartphone,
    Palette,
    Settings,
    Globe,
    Server,
} from "lucide-react";
import { motion } from "motion/react";
import { useSkillsByCategory, useTechnologies } from "../hooks/usePortfolio";

export function Skills() {
    const { data: skillCategories, loading: skillsLoading } =
        useSkillsByCategory();
    const { data: technologies, loading: techLoading } = useTechnologies();

    // Loading state
    if (skillsLoading || techLoading) {
        return (
            <section
                id="skills"
                className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="h-64 bg-gray-200 rounded-lg"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // -- ikon kategori: tahan banting kalau icon null/undefined/beda nama
    const getIconForCategory = (iconName?: string) => {
        const iconMap: Record<string, JSX.Element> = {
            code: <Code className="w-6 h-6" />,
            server: <Server className="w-6 h-6" />,
            database: <Database className="w-6 h-6" />,
            cloud: <Cloud className="w-6 h-6" />,
            smartphone: <Smartphone className="w-6 h-6" />,
            palette: <Palette className="w-6 h-6" />,
            settings: <Settings className="w-6 h-6" />,
            globe: <Globe className="w-6 h-6" />,
        };
        const key = typeof iconName === "string" ? iconName.toLowerCase() : "";
        return iconMap[key] ?? <Code className="w-6 h-6" />;
    };

    // Normalizer skill: string -> {name, level}, jaga Progress biar dapat angka
    const normalizeSkill = (s: any) => {
        if (s && typeof s === "object") {
            const level = Number((s as any).level ?? 0);
            return {
                name: (s as any).name ?? "Unknown",
                level: isNaN(level) ? 0 : level,
            };
        }
        if (typeof s === "string") return { name: s, level: 80 };
        return { name: "Unknown", level: 0 };
    };

    // Mock fallback (dipakai kalau API kosong)
    const mockSkillCategories = [
        {
            title: "Frontend Development",
            icon: <Code className="w-6 h-6" />,
            color: "from-blue-500 to-cyan-500",
            skills: [
                { name: "React.js", level: 95 },
                { name: "Vue.js", level: 88 },
                { name: "TypeScript", level: 90 },
                { name: "Tailwind CSS", level: 92 },
            ],
        },
        {
            title: "Backend Development",
            icon: <Server className="w-6 h-6" />,
            color: "from-green-500 to-emerald-500",
            skills: [
                { name: "Laravel", level: 93 },
                { name: "Node.js", level: 85 },
                { name: "Express.js", level: 82 },
                { name: "REST API", level: 90 },
            ],
        },
        {
            title: "Database",
            icon: <Database className="w-6 h-6" />,
            color: "from-purple-500 to-violet-500",
            skills: [
                { name: "MySQL", level: 88 },
                { name: "PostgreSQL", level: 85 },
                { name: "MongoDB", level: 80 },
                { name: "Redis", level: 75 },
            ],
        },
        {
            title: "Cloud & DevOps",
            icon: <Cloud className="w-6 h-6" />,
            color: "from-orange-500 to-red-500",
            skills: [
                { name: "AWS", level: 85 },
                { name: "Docker", level: 82 },
                { name: "Git", level: 95 },
                { name: "CI/CD", level: 78 },
            ],
        },
        {
            title: "Mobile Development",
            icon: <Smartphone className="w-6 h-6" />,
            color: "from-pink-500 to-rose-500",
            skills: [
                { name: "React Native", level: 85 },
                { name: "Flutter", level: 75 },
                { name: "Ionic", level: 70 },
                { name: "PWA", level: 88 },
            ],
        },
        {
            title: "Design & UI/UX",
            icon: <Palette className="w-6 h-6" />,
            color: "from-indigo-500 to-blue-500",
            skills: [
                { name: "Figma", level: 90 },
                { name: "Adobe XD", level: 85 },
                { name: "Photoshop", level: 80 },
                { name: "UI Design", level: 88 },
            ],
        },
    ];

    const tools = [
        "VS Code",
        "Git",
        "Docker",
        "Postman",
        "Figma",
        "Jira",
        "Slack",
        "Notion",
        "Trello",
        "AWS",
        "Vercel",
        "Netlify",
    ];

    // pilih data: pakai API kalau arraynya ada isinya; else pakai mock
    const categories =
        Array.isArray(skillCategories) && skillCategories.length > 0
            ? skillCategories
            : mockSkillCategories;

    return (
        <section
            id="skills"
            className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl mb-4 text-gray-900">
                        Keahlian & Teknologi
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Teknologi dan tools yang saya kuasai untuk membangun
                        solusi digital yang inovatif
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {categories.map((category: any, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                                <CardHeader className="pb-4">
                                    <div className="flex items-center space-x-3">
                                        <div
                                            className={`p-3 rounded-lg bg-gradient-to-r ${
                                                category.color ||
                                                "from-blue-500 to-purple-500"
                                            } text-white`}
                                        >
                                            {/* kalau dari API: pakai string iconName; kalau mock: langsung JSX icon */}
                                            {Array.isArray(skillCategories) &&
                                            skillCategories.length > 0
                                                ? getIconForCategory(
                                                      (category as any).icon ??
                                                          (category as any)
                                                              .iconName ??
                                                          ""
                                                  )
                                                : (category as any).icon}
                                        </div>
                                        <CardTitle className="text-lg">
                                            {(category as any).name ??
                                                (category as any).title ??
                                                (category as any).category ??
                                                "Kategori"}
                                        </CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {((category as any).skills ?? []).map(
                                        (raw: any, skillIndex: number) => {
                                            const skill = normalizeSkill(raw);
                                            return (
                                                <div key={skillIndex}>
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-sm text-gray-700">
                                                            {skill.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {skill.level}%
                                                        </span>
                                                    </div>
                                                    <Progress
                                                        value={
                                                            Number(
                                                                skill.level
                                                            ) || 0
                                                        }
                                                        className="h-2"
                                                    />
                                                </div>
                                            );
                                        }
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Tools & Technologies */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <Card className="border-0 shadow-lg">
                        <CardHeader className="text-center">
                            <CardTitle className="flex items-center justify-center space-x-3">
                                <Settings className="w-6 h-6 text-blue-600" />
                                <span>Tools & Technologies</span>
                            </CardTitle>
                            <p className="text-gray-600">
                                Tools yang saya gunakan sehari-hari dalam
                                development workflow
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {(Array.isArray(technologies) &&
                                technologies.length > 0
                                    ? technologies
                                    : tools
                                ).map((tool: any, index: number) => (
                                    <Badge
                                        key={index}
                                        variant="secondary"
                                        className="px-4 py-2 bg-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 cursor-default shadow-sm border"
                                    >
                                        {typeof tool === "string"
                                            ? tool
                                            : (tool as any).name ?? "Tool"}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}
