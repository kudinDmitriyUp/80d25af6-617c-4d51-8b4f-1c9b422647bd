"use client";

import { cls } from "@/lib/utils";
import TextBox from "@/components/Textbox";
import AnimationContainer from "@/components/sections/AnimationContainer";
import { useTheme } from "@/providers/themeProvider/ThemeProvider";

interface CalendlyEmbedProps {
  title: string;
  description: string;
  calendlyUrl: string; // The URL for the Calendly embed
  useInvertedBackground?: "noInvert" | "invertDefault";
  animationType?: "fade" | "full";
  className?: string;
  containerClassName?: string;
}

export default function CalendlyEmbed({
  title,
  description,
  calendlyUrl,
  useInvertedBackground = "noInvert",
  animationType = "full",
  className,
  containerClassName,
}: CalendlyEmbedProps) {
  const { borderRadius } = useTheme();
  const isInverted = useInvertedBackground === "invertDefault";

  return (
    <section className={cls("relative w-full py-hero-page-padding", className)}>
      <div className={cls("w-content-width mx-auto relative z-10", containerClassName)}>
        <AnimationContainer animationType={animationType}>
          <TextBox
            textboxLayout="default"
            title={title}
            description={description}
            titleClassName={cls(
              "text-center",
              isInverted ? "text-background" : "text-foreground"
            )}
            descriptionClassName={cls(
              "text-center",
              isInverted ? "text-background" : "text-foreground"
            )}
            className="mb-8"
          />
        </AnimationContainer>
        <AnimationContainer animationType={animationType}>
          <div
            className={cls(
              "overflow-hidden relative",
              borderRadius === "rounded" && "rounded-theme",
              borderRadius === "rounded-theme-capped" && "rounded-theme-capped",
              "h-90 md:h-150"
            )}
          >
            <iframe
              src={calendlyUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              title="Schedule a meeting"
              className="absolute inset-0"
            ></iframe>
          </div>
        </AnimationContainer>
      </div>
    </section>
  );
}