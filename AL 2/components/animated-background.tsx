"use client"

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />
      
      {/* Animated mesh gradient blobs */}
      {/* Top left - Light blue blob */}
      <div 
        className="animate-blob absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(147, 197, 253, 0.5) 0%, rgba(147, 197, 253, 0) 70%)',
        }}
      />
      
      {/* Top right - Purple/violet blob */}
      <div 
        className="animate-blob-reverse absolute -right-20 top-20 h-[600px] w-[600px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(196, 181, 253, 0.5) 0%, rgba(196, 181, 253, 0) 70%)',
          animationDelay: '-5s',
        }}
      />
      
      {/* Middle left - Slate/blue blob */}
      <div 
        className="animate-blob absolute -left-40 top-1/2 h-[400px] w-[400px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(148, 163, 184, 0.4) 0%, rgba(148, 163, 184, 0) 70%)',
          animationDelay: '-10s',
        }}
      />
      
      {/* Center - Cyan/teal blob */}
      <div 
        className="animate-blob-reverse absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(103, 232, 249, 0.4) 0%, rgba(103, 232, 249, 0) 70%)',
          animationDelay: '-7s',
        }}
      />
      
      {/* Bottom right - Indigo blob */}
      <div 
        className="animate-blob absolute -bottom-32 -right-32 h-[550px] w-[550px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(165, 180, 252, 0.5) 0%, rgba(165, 180, 252, 0) 70%)',
          animationDelay: '-3s',
        }}
      />
      
      {/* Bottom left - Sky blue blob */}
      <div 
        className="animate-blob-reverse absolute -bottom-20 left-1/4 h-[350px] w-[350px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(125, 211, 252, 0.4) 0%, rgba(125, 211, 252, 0) 70%)',
          animationDelay: '-12s',
        }}
      />

      {/* Subtle noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
