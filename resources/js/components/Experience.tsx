import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Building, Award } from "lucide-react";
import { motion } from "motion/react";
import { useExperiences, useCertifications } from "../hooks/usePortfolio";

export function Experience() {
    const { data: experiences, loading: expLoading } = useExperiences();
    const { data: certifications, loading: certLoading } = useCertifications();

    // ===== Loading skeleton
    if (expLoading || certLoading) {
        return (
            <section
                id="experience"
                className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
                        </div>
                    </div>
                    <div className="space-y-8">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-48 bg-gray-200 rounded-lg"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ===== Helpers
    const formatDate = (dateString?: string) => {
        if (!dateString) return "";
        const d = new Date(dateString);
        if (isNaN(d.getTime())) return dateString; // biarin string as-is
        return d.toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
        });
    };

    const normDesc = (desc: unknown) => {
        if (Array.isArray(desc)) return desc.filter(Boolean);
        if (typeof desc === "string" && desc.trim() !== "") return [desc];
        return [];
    };

    const normTechs = (exp: any): any[] => {
        const t = Array.isArray(exp?.technologies)
            ? exp.technologies
            : Array.isArray(exp?.stack)
            ? exp.stack
            : [];
        return t.filter(Boolean);
    };

    // ===== Fallback mock jika API kosong
    const mockExperiences = [
        {
            id: 1,
            company: "DLH Medan",
            role: "Full-stack Intern",
            location: "Medan, Indonesia",
            start: "2024-06",
            end: "2024-09",
            type: "Internship",
            description: [
                "Bangun E-Library (Laravel + React) untuk arsip surat",
                "Desain schema DB dan API endpoint dasar",
            ],
            technologies: ["Laravel", "React", "MySQL", "Tailwind", "Sanctum"],
        },
        {
            id: 2,
            company: "Freelance",
            role: "Frontend Dev",
            location: "Remote",
            start: "2023-11",
            end: "2024-03",
            type: "Contract",
            description: [
                "Landing page & dashboard kecil",
                "Optimasi performa dan aksesibilitas UI",
            ],
            technologies: ["React", "TypeScript", "Vite"],
        },
    ];

    const mockCertifications = [
        {
            title: "React + TypeScript",
            issuer: "Udemy",
            date: "2024-05",
            credentialId: "ABC-123",
            url: "#",
        },
        {
            title: "Belajar Laravel",
            issuer: "Dicoding",
            date: "2024-03",
            credentialId: "XYZ-789",
            url: "#",
        },
    ];

    const expList: any[] =
        Array.isArray(experiences) && experiences.length > 0
            ? experiences
            : mockExperiences;
    const certList: any[] =
        Array.isArray(certifications) && certifications.length > 0
            ? certifications
            : mockCertifications;

    return (
        <section
            id="experience"
            className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl mb-4 text-gray-900">
                        Pengalaman & Sertifikasi
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6" />
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Perjalanan profesional dan bukti kompetensi yang saya
                        miliki
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* ===================== Experiences ===================== */}
                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-2xl mb-8 text-gray-900 flex items-center"
                        >
                            <Building className="w-6 h-6 mr-3 text-blue-600" />
                            Pengalaman Kerja
                        </motion.h3>

                        <div className="space-y-8">
                            {expList.map((exp: any, index: number) => {
                                const techs = normTechs(exp);
                                const descs = normDesc(exp?.description);
                                const start =
                                    exp?.start ?? exp?.startDate ?? exp?.from;
                                const end = exp?.end ?? exp?.endDate ?? exp?.to;

                                return (
                                    <motion.div
                                        key={exp.id ?? index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.08,
                                        }}
                                        viewport={{ once: true }}
                                    >
                                        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                                            <CardHeader className="pb-2">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div>
                                                        <CardTitle className="text-lg text-gray-900">
                                                            {exp?.role ??
                                                                exp?.position ??
                                                                "Position"}
                                                        </CardTitle>
                                                        <p className="text-gray-600">
                                                            {exp?.company ??
                                                                exp?.organization ??
                                                                "Company"}
                                                        </p>
                                                    </div>
                                                    <div className="text-right text-sm text-gray-500">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Calendar className="w-4 h-4" />
                                                            <span>
                                                                {formatDate(
                                                                    start
                                                                )}{" "}
                                                                {end
                                                                    ? `- ${formatDate(
                                                                          end
                                                                      )}`
                                                                    : "- Sekarang"}
                                                            </span>
                                                        </div>
                                                        {exp?.location && (
                                                            <div className="flex items-center justify-end gap-2">
                                                                <MapPin className="w-4 h-4" />
                                                                <span>
                                                                    {
                                                                        exp.location
                                                                    }
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </CardHeader>

                                            <CardContent className="space-y-4">
                                                {/* Descriptions */}
                                                {descs.length > 0 && (
                                                    <ul className="list-disc pl-5 space-y-2">
                                                        {descs.map(
                                                            (
                                                                d: any,
                                                                i: number
                                                            ) => (
                                                                <li
                                                                    key={i}
                                                                    className="text-gray-700"
                                                                >
                                                                    {typeof d ===
                                                                    "string"
                                                                        ? d
                                                                        : d?.text ??
                                                                          ""}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                )}

                                                {/* Technologies */}
                                                {techs.length > 0 && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {techs.map(
                                                            (
                                                                t: any,
                                                                i: number
                                                            ) => (
                                                                <Badge
                                                                    key={i}
                                                                    variant="secondary"
                                                                >
                                                                    {typeof t ===
                                                                    "string"
                                                                        ? t
                                                                        : t?.name ??
                                                                          "Tech"}
                                                                </Badge>
                                                            )
                                                        )}
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ===================== Certifications ===================== */}
                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-2xl mb-8 text-gray-900 flex items-center"
                        >
                            <Award className="w-6 h-6 mr-3 text-blue-600" />
                            Sertifikasi Profesional
                        </motion.h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {certList.map((cert: any, index: number) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.08,
                                    }}
                                    viewport={{ once: true }}
                                >
                                    <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-lg text-gray-900">
                                                {cert?.title ??
                                                    cert?.name ??
                                                    "Certification"}
                                            </CardTitle>
                                            <p className="text-gray-600">
                                                {cert?.issuer ??
                                                    cert?.organization ??
                                                    "Issuer"}
                                            </p>
                                        </CardHeader>
                                        <CardContent className="space-y-2 text-sm text-gray-600">
                                            {(cert?.date || cert?.year) && (
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>
                                                        {formatDate(
                                                            cert?.date
                                                        ) || cert?.year}
                                                    </span>
                                                </div>
                                            )}
                                            {cert?.credentialId && (
                                                <div className="text-gray-500">
                                                    ID: {cert.credentialId}
                                                </div>
                                            )}
                                            {cert?.url && (
                                                <a
                                                    href={cert.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Lihat kredensial
                                                </a>
                                            )}
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
