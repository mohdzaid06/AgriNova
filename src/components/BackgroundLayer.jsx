export default function BackgroundLayer(){
  const img = 'https://images.unsplash.com/photo-1451186859696-371d9477be93?q=80&w=1920&auto=format&fit=crop'
  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(2,6,23,0.95), rgba(6,24,33,0.92)), url(${img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(1.1) brightness(0.8)'
        }}
      ></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.14),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(236,72,153,0.12),transparent_65%)]" />
    </div>
  )
}
