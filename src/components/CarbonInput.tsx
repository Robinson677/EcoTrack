interface CarbonInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function CarbonInput({ value, onChange, disabled }: CarbonInputProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="activity-input"
        className="mb-2 block text-sm font-semibold text-gray-800"
      >
        ¿Qué hiciste hoy?
      </label>
      <textarea
        id="activity-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder='Ejemplo: "Hoy comí carne y viajé 20 km en bus"'
        rows={4}
        className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-base text-gray-900 shadow-sm transition focus:border-eco-500 focus:outline-none focus:ring-2 focus:ring-eco-200 disabled:cursor-not-allowed disabled:bg-gray-50"
      />
    </div>
  );
}
