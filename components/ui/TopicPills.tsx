/** Compact topic pills. One line from 1280px up (no scrolling); wraps below that, where one line can't fit. */
export function TopicPills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 xl:flex-nowrap">
      {items.map((t) => (
        <li
          key={t}
          className="cursor-default whitespace-nowrap rounded-full border-2 border-brand-navy bg-canvas px-3 py-1.5 text-[0.8rem] font-semibold shadow-[2px_2px_0_0_#012d3b] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[4px_4px_0_0_#012d3b]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
