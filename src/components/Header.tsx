export function Header() {
  return (
    <header className="text-center">
      <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full bg-eco-100 px-4 py-1.5 text-sm font-medium text-eco-800">
        <span aria-hidden="true">🌱</span>
        <span>Estimación educativa de huella de carbono</span>
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
        EcoTrack
      </h1>
      <p className="mt-3 text-lg text-eco-700 sm:text-xl">
        Conoce el impacto ambiental de tu día
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
        Describe tus actividades en lenguaje natural y obtén una estimación
        aproximada de tus emisiones de CO₂. Ideal para aprender sobre
        sostenibilidad de forma sencilla.
      </p>
    </header>
  );
}
