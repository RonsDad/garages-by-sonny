interface PageHeaderProps {
  backgroundImage: string
  title: string
  subtitle?: string
  description?: string
  className?: string
}

export default function PageHeader({
  backgroundImage,
  title,
  subtitle,
  description,
  className = ""
}: PageHeaderProps) {
  return (
    <section
      className={`relative pt-32 pb-20 bg-cover bg-center bg-no-repeat ${className}`}
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`
      }}
    >
      <div className="container relative z-10">
        <div className="max-w-4xl text-white">
          {subtitle && (
            <p className="text-xs font-light tracking-[0.3em] uppercase mb-4 text-white/90">
              {subtitle}
            </p>
          )}
          <h1 className="text-5xl lg:text-7xl font-thin leading-tight mb-8">
            {title}
          </h1>
          {description && (
            <p className="text-lg font-light max-w-2xl leading-relaxed text-white/90">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
