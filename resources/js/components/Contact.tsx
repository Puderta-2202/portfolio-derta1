import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageCircle,
    Clock,
    Globe,
    Linkedin,
    Github,
    Twitter,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import { motion } from "motion/react";
import {
    usePersonalInfo,
    useSocialLinks,
    useContactForm,
} from "../hooks/usePortfolio";
import React from "react";

export function Contact() {
    const { data: personalInfo } = usePersonalInfo();
    const { data: socialLinks } = useSocialLinks();
    const { submitForm, loading, error, success, reset } = useContactForm();

    const [formData, setFormData] = React.useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        project_type: "",
        budget_range: "",
    });

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await submitForm(formData);
        if (success) {
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
                project_type: "",
                budget_range: "",
            });
        }
    };

    React.useEffect(() => {
        if (success || error) {
            const timer = setTimeout(() => {
                reset();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [success, error, reset]);
    const contactInfo = [
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email",
            value: personalInfo?.email || "developer@email.com",
            description: "Kirim email untuk project inquiry",
            color: "from-blue-500 to-cyan-500",
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Telepon",
            value: personalInfo?.phone || "+62 812-3456-7890",
            description: "Available on weekdays 9AM-6PM",
            color: "from-green-500 to-emerald-500",
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Lokasi",
            value: personalInfo?.location || "Jakarta, Indonesia",
            description: "Open for remote collaboration",
            color: "from-purple-500 to-violet-500",
        },
        {
            icon: <Clock className="w-6 h-6" />,
            title: "Response Time",
            value: "24 Hours",
            description: "Average response time for emails",
            color: "from-orange-500 to-red-500",
        },
    ];

    const mockSocialLinks = [
        {
            icon: <Github className="w-5 h-5" />,
            name: "GitHub",
            url: "#",
            color: "hover:text-gray-800",
        },
        {
            icon: <Linkedin className="w-5 h-5" />,
            name: "LinkedIn",
            url: "#",
            color: "hover:text-blue-600",
        },
        {
            icon: <Twitter className="w-5 h-5" />,
            name: "Twitter",
            url: "#",
            color: "hover:text-blue-400",
        },
        {
            icon: <Globe className="w-5 h-5" />,
            name: "Website",
            url: "#",
            color: "hover:text-purple-600",
        },
    ];

    const getSocialIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case "github":
                return <Github className="w-5 h-5" />;
            case "linkedin":
                return <Linkedin className="w-5 h-5" />;
            case "twitter":
                return <Twitter className="w-5 h-5" />;
            case "email":
            case "mail":
                return <Mail className="w-5 h-5" />;
            default:
                return <Globe className="w-5 h-5" />;
        }
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl lg:text-4xl mb-4 text-gray-900">
                        Mari Berkolaborasi
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Punya proyek menarik? Mari diskusikan bagaimana saya
                        bisa membantu mewujudkan ide Anda
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-xl text-gray-900 mb-6">
                            Informasi Kontak
                        </h3>

                        {contactInfo.map((info, index) => (
                            <Card
                                key={index}
                                className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-start space-x-4">
                                        <div
                                            className={`p-3 rounded-lg bg-gradient-to-r ${info.color} text-white flex-shrink-0`}
                                        >
                                            {info.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-lg text-gray-900 mb-1">
                                                {info.title}
                                            </h4>
                                            <p className="text-gray-800 mb-1">
                                                {info.value}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {info.description}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* Social Links */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Follow Me
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex space-x-4">
                                    {socialLinks && socialLinks.length > 0
                                        ? socialLinks
                                              .filter((link) => link.is_active)
                                              .map((social, index) => (
                                                  <a
                                                      key={index}
                                                      href={social.url}
                                                      target="_blank"
                                                      rel="noopener noreferrer"
                                                      className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-gray-200"
                                                      title={social.platform}
                                                  >
                                                      {getSocialIcon(
                                                          social.platform
                                                      )}
                                                  </a>
                                              ))
                                        : mockSocialLinks.map(
                                              (social, index) => (
                                                  <a
                                                      key={index}
                                                      href={social.url}
                                                      target="_blank"
                                                      rel="noopener noreferrer"
                                                      className={`w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-gray-200 ${social.color}`}
                                                      title={social.name}
                                                  >
                                                      {social.icon}
                                                  </a>
                                              )
                                          )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center">
                                    <MessageCircle className="w-6 h-6 mr-3 text-blue-600" />
                                    Kirim Pesan
                                </CardTitle>
                                <p className="text-gray-600">
                                    Ceritakan tentang proyek Anda dan mari kita
                                    diskusikan lebih lanjut
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Success/Error Messages */}
                                {success && (
                                    <div className="flex items-center space-x-2 p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-green-600" />
                                        <span className="text-green-700">
                                            Pesan berhasil dikirim! Terima kasih
                                            atas minat Anda.
                                        </span>
                                    </div>
                                )}

                                {error && (
                                    <div className="flex items-center space-x-2 p-4 bg-red-50 border border-red-200 rounded-lg">
                                        <AlertCircle className="w-5 h-5 text-red-600" />
                                        <span className="text-red-700">
                                            Terjadi kesalahan: {error}
                                        </span>
                                    </div>
                                )}

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-2">
                                                Nama Lengkap{" "}
                                                <span className="text-red-500">
                                                    *
                                                </span>
                                            </label>
                                            <Input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                placeholder="Masukkan nama lengkap Anda"
                                                className="border-gray-200 focus:border-blue-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-2">
                                                Email{" "}
                                                <span className="text-red-500">
                                                    *
                                                </span>
                                            </label>
                                            <Input
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder="nama@email.com"
                                                className="border-gray-200 focus:border-blue-500"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-2">
                                                Nomor Telepon
                                            </label>
                                            <Input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                placeholder="+62 812-3456-7890"
                                                className="border-gray-200 focus:border-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-2">
                                                Jenis Proyek
                                            </label>
                                            <select
                                                name="project_type"
                                                value={formData.project_type}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            >
                                                <option value="">
                                                    Pilih jenis proyek
                                                </option>
                                                <option value="website">
                                                    Website Development
                                                </option>
                                                <option value="mobile">
                                                    Mobile App
                                                </option>
                                                <option value="ecommerce">
                                                    E-Commerce
                                                </option>
                                                <option value="dashboard">
                                                    Dashboard/Admin
                                                </option>
                                                <option value="api">
                                                    API Development
                                                </option>
                                                <option value="other">
                                                    Lainnya
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">
                                            Budget Range
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {[
                                                "< Rp 10 Juta",
                                                "Rp 10 - 25 Juta",
                                                "Rp 25 - 50 Juta",
                                                "Rp 50 - 100 Juta",
                                                "> Rp 100 Juta",
                                            ].map((budget, index) => (
                                                <Badge
                                                    key={index}
                                                    variant={
                                                        formData.budget_range ===
                                                        budget
                                                            ? "default"
                                                            : "outline"
                                                    }
                                                    className="cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                                                    onClick={() =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            budget_range:
                                                                budget,
                                                        }))
                                                    }
                                                >
                                                    {budget}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">
                                            Subjek{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <Input
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            placeholder="Subjek pesan Anda"
                                            className="border-gray-200 focus:border-blue-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">
                                            Deskripsi Proyek{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <Textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder="Ceritakan detail proyek Anda, fitur yang diinginkan, timeline, dan requirement lainnya..."
                                            rows={6}
                                            className="border-gray-200 focus:border-blue-500 resize-none"
                                            required
                                        />
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            id="agree"
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            required
                                        />
                                        <label
                                            htmlFor="agree"
                                            className="text-sm text-gray-600"
                                        >
                                            Saya setuju untuk dihubungi mengenai
                                            proyek ini
                                        </label>
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={loading}
                                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                                Mengirim...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 mr-2" />
                                                Kirim Pesan
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
