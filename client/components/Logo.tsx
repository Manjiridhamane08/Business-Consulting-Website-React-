import { TrendingUp } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export default function Logo({ className = "", size = "md", showText = true }: LogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12"
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      <div className="relative">
        <div className={`${sizeClasses[size]} bg-gradient-to-br from-brand-600 to-accent-600 rounded-lg flex items-center justify-center shadow-lg`}>
          <TrendingUp className={`${size === 'sm' ? 'h-4 w-4' : size === 'md' ? 'h-5 w-5' : 'h-6 w-6'} text-white`} />
        </div>
        {/* Accent dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full border-2 border-white"></div>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <div className={`${textSizes[size]} font-bold text-gray-900 leading-tight`}>
            Business<span className="text-brand-600">Pro</span>
          </div>
          {size !== 'sm' && (
            <div className="text-xs text-gray-500 leading-tight">
              Transform • Grow • Succeed
            </div>
          )}
        </div>
      )}
    </div>
  );
}
