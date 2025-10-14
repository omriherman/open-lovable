import Link from "next/link";

export default function HomeHeroBadge() {
  return (
    <Link
      className="p-[6px] rounded-full flex w-max mx-auto mb-16 lg:mb-20 items-center relative inside-border before:border-border-faint group hover:scale-105 transition-all duration-300 bg-white/60 backdrop-blur-sm shadow-lg hover:shadow-xl"
      href="#"
      onClick={(e) => e.preventDefault()}
    >
      <div className="px-10 py-1 text-[13px] font-medium tracking-wide">✨ Website Builder</div>

      <div className="p-1">
        <div className="size-20 bg-accent-black flex-center rounded-full group-hover:bg-heat-100 transition-all duration-300 group-hover:w-32">
          <svg
            fill="none"
            height="8"
            viewBox="0 0 10 8"
            width="10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
              d="M6 1L9 4L6 7"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.25"
            />

            <path
              className="transition-all duration-300 -translate-x-3 group-hover:translate-x-0 scale-x-[0] group-hover:scale-x-[1] origin-right"
              d="M1 4L9 4"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.25"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
