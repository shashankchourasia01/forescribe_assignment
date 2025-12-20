// type Props = {
//   label: string;
//   variant?: "primary" | "secondary";
// };

export default function ProviderButton({ label, variant = "primary" }: Props) {
  return (
    <button
      className={`w-full py-3 rounded-lg font-medium transition
        ${
          variant === "primary"
            ? "bg-purple-600 text-white hover:bg-purple-700"
            : "bg-gray-700 text-white hover:bg-gray-800"
        }
      `}
    >
      {label}
    </button>
  );
}
