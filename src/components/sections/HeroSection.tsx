import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GradientButton } from "../ui/GradientButton";
import profilePhoto from "@/assets/profile-photo.jpg";
import { HERO } from "@/constants/content";

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const reveal = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.45,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  });

  return (
    <section className="flex min-h-[100svh] items-center border-b border-border pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid w-full max-w-[1080px] items-end gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-16 lg:px-12">
        <div>
          <motion.div
            {...reveal(0)}
            className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground sm:mb-9"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-primary"
            />
            <span>{HERO.STATUS_BADGE}</span>
          </motion.div>

          <motion.h1
            {...reveal(0.06)}
            className="max-w-4xl text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-foreground"
          >
            {HERO.TITLE}{" "}
            <span className="text-primary">{HERO.TITLE_HIGHLIGHT}</span>
          </motion.h1>

          <motion.p
            {...reveal(0.12)}
            className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:mt-9 sm:text-lg sm:leading-8"
          >
            {HERO.DESCRIPTION.INTRO}{" "}
            {HERO.DESCRIPTION.SPECIALIZATION}{" "}
            <span className="text-foreground">{HERO.DESCRIPTION.FINTECH}</span>
            {" & "}
            <span className="text-foreground">{HERO.DESCRIPTION.CRYPTO}</span>{" "}
            {HERO.DESCRIPTION.SKILLS}
          </motion.p>

          <motion.div
            {...reveal(0.18)}
            className="mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:items-center"
          >
            <GradientButton
              type="button"
              variant="primary"
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="w-full sm:w-auto"
            >
              {HERO.CTA.PRIMARY}
              <ArrowRight aria-hidden="true" size={18} />
            </GradientButton>
            <GradientButton
              type="button"
              variant="outline"
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto"
            >
              {HERO.CTA.SECONDARY}
            </GradientButton>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.12 }}
          className="order-first justify-self-start lg:order-last lg:justify-self-end"
        >
          <img
            src={profilePhoto}
            alt={HERO.PROFILE_ALT}
            width={176}
            height={220}
            className="h-32 w-28 rounded-sm border border-border object-cover grayscale sm:h-40 sm:w-32 lg:h-52 lg:w-44"
            style={{ objectPosition: "center 15%" }}
          />
        </motion.div>
      </div>
    </section>
  );
};
