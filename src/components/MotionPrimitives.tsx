import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Fail-safe Reveal: subtle upward lift & full opacity — never leaves content
 * permanently stuck at opacity: 0 on fast scrolls or reduced-motion devices.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
}) => (
  <motion.div
    initial={{ opacity: 0.92, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface ImageCurtainProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  priority?: boolean;
}

/**
 * Fail-safe Image Frame: ALWAYS 100% visible (no inset(0 0 100% 0) hiding bug!).
 * Uses a subtle scale-settle transform for tactile depth.
 */
export const ImageCurtain: React.FC<ImageCurtainProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  priority = false,
}) => (
  <div className={`relative overflow-hidden bg-[#EEE8DF] ${className}`}>
    <motion.img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      initial={{ scale: 1.05 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={`block h-full w-full object-cover ${imgClassName}`}
    />
  </div>
);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  offset?: number;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  offset = 28,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#EEE8DF] ${className}`}>
      <motion.img
        style={{ y, scale: 1.12 }}
        src={src}
        alt={alt}
        loading="lazy"
        className="block h-full w-full object-cover will-change-transform"
      />
    </div>
  );
};

interface HairlineProps {
  className?: string;
  dark?: boolean;
  delay?: number;
}

export const Hairline: React.FC<HairlineProps> = ({
  className = '',
  dark = false,
  delay = 0,
}) => (
  <motion.div
    initial={{ scaleX: 0.25, opacity: 0.7 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    className={`h-px w-full origin-left ${dark ? 'bg-white/20' : 'bg-[#E5DDD3]'} ${className}`}
  />
);

interface DrawnUnderlineProps {
  children: React.ReactNode;
  className?: string;
}

export const DrawnUnderline: React.FC<DrawnUnderlineProps> = ({ children, className = '' }) => (
  <span className={`relative inline-block ${className}`}>
    {children}
    <motion.span
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.85, delay: 0.35, ease: EDITORIAL_EASE }}
      className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#A85D2B]"
    />
  </span>
);
