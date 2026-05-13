import Link from "next/link";

export default function ToolCard({ title, description, icon: Icon, href }) {
  return (
    <Link href={href} className="block h-full">
      <div
        className="
          group
          h-[220px]
          rounded-[24px]
          border
          border-[var(--border)]
          bg-gradient-to-br
          from-white
          via-white
          to-slate-50
          p-6
          shadow-[var(--shadow-sm)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-[var(--shadow-lg)]
          flex
          flex-col
        "
      >
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-blue-50
            text-[var(--primary)]
            transition-all
            duration-300
            group-hover:bg-blue-100
          "
        >
          <Icon size={24} />
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <h3
            className="
              text-[18px]
              font-[700]
              leading-[1.25]
              tracking-[-0.4px]
              text-[var(--heading)]
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-3
              text-[15px]
              leading-[1.6]
              text-[var(--subtext)]
            "
          >
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}
