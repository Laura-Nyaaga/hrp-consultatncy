// Reusable section header component
export default function SectionHeader({ 
  title, 
  subtitle, 
  className = '',
  titleClassName = '',
  subtitleClassName = ''
}) {
  return (
    <div className={className}>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${titleClassName}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl text-gray-600 max-w-3xl ${subtitleClassName}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}