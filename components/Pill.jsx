export default function Pill({ text, className = "", icon }) {
  return (
    <div
      className={`flex items-center gap-3 px-7 py-3 rounded-full ${className}`}
    >
      {icon && <span>{icon}</span>}
      <span className="font-medium text-[16px]">{text}</span>
    </div>
  );
}