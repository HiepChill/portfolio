import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/constants/content";

export const ContactSection = () => {
    return (
        <SectionWrapper id="contact" className="border-t border-border">
            <div>
                <motion.span
                    variants={itemVariants}
                    className="section-kicker"
                >
                    {CONTACT.LABEL}
                </motion.span>

                <motion.h2
                    variants={itemVariants}
                    className="mt-5 max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl"
                >
                    {CONTACT.TITLE}
                </motion.h2>

                <motion.p
                    variants={itemVariants}
                    className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg"
                >
                    {CONTACT.DESCRIPTION}
                </motion.p>

                <motion.a
                    variants={itemVariants}
                    href={`mailto:${CONTACT.INFO.EMAIL}`}
                    className="group mt-12 flex w-full items-center justify-between gap-4 border-y border-border py-6 text-xl text-foreground transition-colors hover:text-primary sm:py-8 sm:text-3xl"
                >
                    <span className="break-all">{CONTACT.INFO.EMAIL}</span>
                    <ArrowUpRight
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-8 sm:w-8"
                    />
                </motion.a>

                <motion.div
                    variants={itemVariants}
                    className="mt-10 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
                >
                    <p className="max-w-lg text-sm leading-6 text-muted-foreground">
                        {CONTACT.INFO.DESCRIPTION}
                    </p>

                    <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {CONTACT.SOCIAL.TITLE}
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-3">
                            {CONTACT.SOCIAL.LINKS.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target={social.id === "email" ? undefined : "_blank"}
                                    rel={social.id === "email" ? undefined : "noopener noreferrer"}
                                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:text-primary hover:underline"
                                >
                                    {social.label}
                                    {social.id !== "email" && (
                                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};
