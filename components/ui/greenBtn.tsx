export default function GreenBtn({
  icon,
  text,
}: {
  icon?: React.ReactNode;
  text: string;
}) {
  return (
    <div className="bg-appPrimary text-20px font-medium flex items-center justify-center gap-2 px-4 py-2 rounded-[30px] text-white cursor-pointer">
      {icon}
      {text}
    </div>
  );
}
