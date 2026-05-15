type CardProps = {
  id: string;
  title: string;
  subtitle?: string;
  done: boolean;
  onToggle: (id: string) => void;
};

export default function Card({ id, title, subtitle, done, onToggle }: CardProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(id)}
      aria-pressed={done}
      className={[
        "flex w-full cursor-pointer touch-manipulation items-center rounded-xl border border-[#EADFAE] bg-[#FFFDF5] px-3 py-3 text-left shadow-[0_2px_6px_rgba(11,59,90,0.08)] transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F95DC]/50",
        done ? "opacity-70" : "opacity-100",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "mr-3 grid h-7 w-7 place-items-center rounded-md border-[1.5px] text-sm font-bold",
          done
            ? "border-[#2F95DC] bg-[#2F95DC] text-white"
            : "border-[#9DC7E3] bg-white text-transparent",
        ].join(" ")}
      >
        ✓
      </span>

      <span className="flex-1">
        <span
          className={[
            "block text-base font-semibold text-[#0B3B5A]",
            done ? "text-[#6C8090] line-through" : "no-underline",
          ].join(" ")}
        >
          {title}
        </span>
        {subtitle ? (
          <span
            className={[
              "mt-0.5 block text-sm",
              done ? "text-[#6C8090]" : "text-[#4A6A80]",
            ].join(" ")}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </button>
  );
}