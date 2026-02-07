import SearchIcon from "@/components/icons/SearchIcon";

type InputProps = {
  type: "text" | "email" | "password";
  placeholder: string;
};

export default function Input({ type, placeholder }: InputProps) {
  return (
    <div className="relative">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5" />

      <input
        type={type}
        placeholder={placeholder}
        className="rounded-4xl text-inputColor border border-inputBorder w-[182px] md:w-[230px] h-[30px] px-3 py-2 text-[12px] pl-10"
      />
    </div>
  );
}
