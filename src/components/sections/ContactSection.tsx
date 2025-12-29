import { useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { GradientButton } from "../ui/GradientButton";
import {
    Github,
    Linkedin,
    Twitter,
    Mail,
    Send,
    CheckCircle,
    Facebook,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const socialLinks = [
    { icon: Github, href: "https://github.com/HiepChill", label: "GitHub" },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/andrewchu10/",
        label: "LinkedIn",
    },
    {
        icon: Facebook,
        href: "https://facebook.com/hiepchu03",
        label: "Facebook",
    },
    { icon: Mail, href: "mailto:cmvhiep.work@gmail.com", label: "Email" },
];

export const ContactSection = () => {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormState({ name: "", email: "", message: "" });

        toast({
            title: "Message sent!",
            description:
                "Thank you for reaching out. I'll get back to you soon.",
        });

        // Reset submitted state after 3 seconds
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <SectionWrapper id="contact" className="relative">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

            <div className="relative max-w-4xl mx-auto">
                <motion.span
                    variants={itemVariants}
                    className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase mb-3 sm:mb-4 block text-center"
                >
                    Get In Touch
                </motion.span>

                <motion.h2
                    variants={itemVariants}
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-center"
                >
                    Let's Work Together
                </motion.h2>

                <motion.p
                    variants={itemVariants}
                    className="text-sm sm:text-base text-muted-foreground text-center max-w-xl mx-auto mb-8 sm:mb-12"
                >
                    Have a project in mind or want to discuss opportunities? I'd
                    love to hear from you.
                </motion.p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Contact Form */}
                    <motion.form
                        variants={itemVariants}
                        onSubmit={handleSubmit}
                        className="glass rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 order-2 lg:order-1"
                    >
                        <div className="space-y-4 sm:space-y-6">
                            {/* Name and Email - stacked on mobile, side-by-side on tablet+ */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formState.name}
                                        onChange={(e) =>
                                            setFormState({
                                                ...formState,
                                                name: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm sm:text-base"
                                        placeholder="Your name"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formState.email}
                                        onChange={(e) =>
                                            setFormState({
                                                ...formState,
                                                email: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm sm:text-base"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    value={formState.message}
                                    onChange={(e) =>
                                        setFormState({
                                            ...formState,
                                            message: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none text-sm sm:text-base"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <GradientButton
                                type="submit"
                                variant="primary"
                                className="w-full"
                                disabled={isSubmitting || isSubmitted}
                            >
                                {isSubmitting ? (
                                    <>Sending...</>
                                ) : isSubmitted ? (
                                    <>
                                        <CheckCircle size={18} />
                                        Sent!
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send size={18} />
                                    </>
                                )}
                            </GradientButton>
                        </div>
                    </motion.form>

                    {/* Social Links & Info */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col justify-center order-1 lg:order-2"
                    >
                        <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">
                            Connect With Me
                        </h3>

                        <div className="flex gap-3 sm:gap-4 mb-6 sm:mb-8">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 sm:p-3.5 rounded-xl glass glass-hover group min-w-[48px] min-h-[48px] flex items-center justify-center"
                                    aria-label={social.label}
                                >
                                    <social.icon
                                        size={22}
                                        className="text-muted-foreground group-hover:text-primary transition-colors"
                                    />
                                </a>
                            ))}
                        </div>

                        <div className="glass rounded-xl p-4 sm:p-6">
                            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                                Based in the digital realm, working with clients
                                globally. Available for freelance projects,
                                consulting, and full-time opportunities.
                            </p>
                            <p className="text-sm sm:text-base text-foreground font-medium">
                                cmvhiep.work@gmail.com
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </SectionWrapper>
    );
};
