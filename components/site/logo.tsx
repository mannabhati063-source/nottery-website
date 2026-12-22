export function Logo({ className = "size-8" }: { className?: string }) {
  return (
    <img
      src="/icon.png?v=2"
      alt="Nottery Client"
      style={{ imageRendering: "pixelated" }}
      className={className}
    />
  )
}
