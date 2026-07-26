interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: React.ReactNode;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
}: StatCardProps) {
  return (
    <article
      className="
        p-6 transition-all duration-200
        bg-white dark:bg-primary-800
        border border-primary-100 dark:border-primary-700
        shadow-sm rounded-2xl
        hover:border-accent-200 dark:hover:border-accent-500
        hover:shadow-md
      "
    >
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-medium text-primary-500 dark:text-primary-300">
          {title}
        </span>

        <div
          className="
            p-3 rounded-xl
            bg-accent-100 dark:bg-accent-900/50
            text-accent-600 dark:text-accent-300
          "
        >
          {icon}
        </div>
      </div>

      <h2 className="mb-1 text-4xl text-primary-900 dark:text-white title">
        {value}
      </h2>

      <p className="text-sm text-primary-400 dark:text-primary-300">
        {subtitle}
      </p>
    </article>
  );
}