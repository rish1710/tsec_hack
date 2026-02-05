interface LogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

export function Logo({ size = "md", showText = true, className = "" }: LogoProps) {
  const sizeMap = {
    sm: 24,
    md: 40,
    lg: 64
  }

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl"
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/final_logo_blue_murph.png"
        alt="murph logo"
        width={sizeMap[size]}
        height={sizeMap[size]}
        className="object-contain"
      />
      {showText && (
        <span className={`font-black text-slate-900 tracking-tight ${textSizeClasses[size]}`}>
          murph
        </span>
      )}
    </div>
  )
}
