import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * AnimatedSection — Scroll-reveal wrapper
 * Fades in + slides up when the element enters the viewport.
 */
export function AnimatedSection({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'none'
  duration = 0.6,
  distance = 40,
  once = true,
  threshold = 0.15,
  ...props 
}) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold });

  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  const offset = directionMap[direction] || directionMap.up;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.25, 0.1, 0.25, 1] 
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerContainer — Animates children one after another
 */
export function StaggerContainer({ 
  children, 
  className = '', 
  staggerDelay = 0.1,
  once = true,
  threshold = 0.1,
  ...props 
}) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem — Child of StaggerContainer
 */
export function StaggerItem({ 
  children, 
  className = '', 
  direction = 'up',
  distance = 30,
  ...props 
}) {
  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  const offset = directionMap[direction] || directionMap.up;

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, ...offset },
        visible: { 
          opacity: 1, 
          x: 0, 
          y: 0,
          transition: { 
            duration: 0.5, 
            ease: [0.25, 0.1, 0.25, 1] 
          }
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * CountUp — Animated number counter
 */
export function CountUp({ 
  end, 
  duration = 2, 
  prefix = '', 
  suffix = '',
  className = '',
  decimals = 0,
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
    >
      {inView ? (
        <motion.span
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
        >
          {prefix}
          <motion.span
            initial={0}
            animate={end}
            transition={{ duration, ease: 'easeOut' }}
          >
            {/* We use a simple approach: render the end value immediately with a fade */}
            {typeof end === 'number' ? end.toLocaleString('en-IN', { maximumFractionDigits: decimals }) : end}
          </motion.span>
          {suffix}
        </motion.span>
      ) : (
        <span>{prefix}0{suffix}</span>
      )}
    </motion.span>
  );
}

/**
 * GradientText — Animated gradient text
 */
export function GradientText({ 
  children, 
  className = '',
  from = '#0F6E56',
  via = '#1D9E75', 
  to = '#D4AF37',
}) {
  return (
    <span
      className={className}
      style={{
        background: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {children}
    </span>
  );
}

const tintClasses = {
  light: 'glass-card',
  dark: 'glass-card glass-card--dark',
  gold: 'glass-card glass-card--gold',
  subtle: 'glass-card glass-card--subtle',
};

/**
 * GlassCard — Frosted glass card with optional border glow
 */
export function GlassCard({ 
  children, 
  className = '', 
  glassTint = 'light',
  glow = false,
  ...props 
}) {
  const baseGlassClass = tintClasses[glassTint] || tintClasses.light;
  const glowClass = glow ? ' glass-card--glow' : '';
  const finalClassName = `${baseGlassClass}${glowClass} ${className}`.trim();

  return (
    <motion.div
      className={finalClassName}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
