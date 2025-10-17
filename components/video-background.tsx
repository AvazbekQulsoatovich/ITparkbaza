"use client"

export function VideoBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95 z-10" />
      <img
        src="/it-park-modern-office-with-developers-coding.jpg"
        alt="IT Park"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/30 animate-pulse z-10"
        style={{ animationDuration: "8s" }}
      />

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float z-10" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float z-10"
        style={{ animationDelay: "3s" }}
      />
    </div>
  )
}
