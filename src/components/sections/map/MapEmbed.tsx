"use client";

import { cls } from "@/lib/utils";
import AnimationContainer from "@/components/sections/AnimationContainer";
import TextBox from "@/components/Textbox";

interface MapEmbedProps {
  title: string;
  description: string;
  mapEmbedUrl: string;
  useInvertedBackground?: boolean;
  className?: string;
  containerClassName?: string;
  animationType?: "none" | "fade-in" | "slide-up";
}

const MapEmbed: React.FC<MapEmbedProps> = ({
  title,
  description,
  mapEmbedUrl,
  useInvertedBackground = false,
  className,
  containerClassName,
  animationType = "fade-in",
}) => {
  const textColorClass = useInvertedBackground ? "text-background" : "text-foreground";

  return (
    <section className={cls("relative w-full", className)}>
      <div className={cls("w-content-width mx-auto relative z-10 py-8", containerClassName)}>
        <TextBox
          title={title}
          description={description}
          titleClassName={cls(textColorClass, "text-center")}
          descriptionClassName={cls(textColorClass, "text-center")}
          layout="default"
          className="mb-8"
        />
        <AnimationContainer animationType={animationType}>
          <div className="relative w-full h-90 md:h-120 lg:h-150 rounded-theme overflow-hidden">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location on Google Maps"
              className="absolute inset-0"
            ></iframe>
          </div>
        </AnimationContainer>
      </div>
    </section>
  );
};

export default MapEmbed;
