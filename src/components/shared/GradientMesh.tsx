"use client";

type GradientMeshProps = { className?: string };

export function GradientMesh({ className = "" }: GradientMeshProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="absolute -top-1/2 -right-1/4 w-[80%] aspect-square rounded-full bg-dice-primary/20 blur-[120px] animate-gradient-drift" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[70%] aspect-square rounded-full bg-dice-secondary/15 blur-[100px] animate-gradient-drift" style={{ animationDelay: "-4s" }} />
      <div className="absolute top-1/3 left-1/2 w-96 h-96 rounded-full bg-dice-accent/10 blur-[80px]" />
    </div>
  );
}
