import Link from "next/link";

type IaProtoCardProps = {
  href: string;
  title: string;
  description?: string;
  tag?: string;
};

export default function IaProtoCard({ href, title, description, tag }: IaProtoCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-lg border border-stone-30 bg-misty-cream p-4 transition-colors duration-[240ms] hover:border-lantern-amber/60 hover:bg-misty-cream/80"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-body font-medium text-ink group-hover:text-stone-gray">{title}</span>
        {tag ? (
          <span className="shrink-0 rounded-full border border-stone-30 px-2 py-0.5 text-[11px] text-stone-gray">
            {tag}
          </span>
        ) : null}
      </div>
      {description ? <p className="mt-2 text-caption text-stone-gray leading-relaxed">{description}</p> : null}
    </Link>
  );
}
