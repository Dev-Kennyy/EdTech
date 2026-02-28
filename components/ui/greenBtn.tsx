export default function GreenBtn({
  icon,
  text,
  onClick,
}: {
  icon?: React.ReactNode;
  text: string;
  onClick?: () => void;
}) {
  return (
    <div
      className="bg-appPrimary text-20px font-medium flex items-center justify-center gap-2 px-4 py-2 rounded-[30px] text-white cursor-pointer"
      onClick={onClick}
    >
      {icon}
      {text}
    </div>
  );
}
