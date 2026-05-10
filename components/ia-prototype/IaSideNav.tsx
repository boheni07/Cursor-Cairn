import Link from "next/link";

export type IaSideNavItem = { href: string; label: string };

type IaSideNavProps = {
  title: string;
  items: IaSideNavItem[];
};

export default function IaSideNav({ title, items }: IaSideNavProps) {
  return (
    <aside className="hidden w-52 shrink-0 border-r border-stone-30 bg-misty-cream/50 py-8 pr-4 lg:block">
      <p className="mb-4 px-3 text-caption font-medium uppercase tracking-[0.06em] text-stone-gray">
        {title}
      </p>
      <nav aria-label={title}>
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-body text-ink transition-colors duration-[240ms] hover:bg-amber-10/50"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
