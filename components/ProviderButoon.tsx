import Image from "next/image";

type Props = {
  label: string;
  variant?: "primary" | "secondary";
  icon?: string;
};

export default function ProviderButton({
  label,
  variant = "primary",
  icon,
}: Props) {
  return (
    <button
      className={`flex w-full items-center justify-center gap-3 py-3 rounded-lg font-medium transition
        ${
          variant === "primary"
            ? "bg-purple-600 text-white hover:bg-purple-700"
            : "bg-gray-700 text-white hover:bg-gray-800"
        }
      `}
    >
      {icon && (
        <Image
          src={icon}
          alt=""
          width={20}
          height={20}
        />
      )}
      {label}
    </button>
  );
}
