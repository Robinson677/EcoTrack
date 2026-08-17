interface CalculateButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export function CalculateButton({
  onClick,
  disabled,
  loading,
}: CalculateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className="w-full rounded-xl bg-eco-600 px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-eco-700 focus:outline-none focus:ring-2 focus:ring-eco-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {loading ? "Calculando..." : "Calcular mi huella"}
    </button>
  );
}
