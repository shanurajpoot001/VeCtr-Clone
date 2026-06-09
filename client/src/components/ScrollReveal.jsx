import useScrollReveal from '../hooks/useScrollReveal';

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as: Tag = 'div',
}) {
  const { ref, visible } = useScrollReveal();

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal scroll-reveal-${direction} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
