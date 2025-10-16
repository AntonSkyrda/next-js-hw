import Link from "next/link";

export const MenuComponent = () => {
    return (
        <div
            className="
        sticky top-0 z-50
        bg-white/80 backdrop-blur
        border-b border-slate-200
        dark:bg-slate-900/70 dark:border-slate-800
      "
        >
            {/* робимо контейнер флексом і центруємо вміст */}
            <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-center">
                {/* а сам список теж центруємо */}
                <ul className="flex items-center justify-center gap-3 sm:gap-5">
                    <li>
                        <Link
                            href="/"
                            className="inline-block px-3 py-2 rounded-xl text-sm font-medium
              text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition
              focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60
              dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/posts"
                            className="inline-block px-3 py-2 rounded-xl text-sm font-medium
              text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition
              focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60
              dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                        >
                            Posts
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/comments"
                            className="inline-block px-3 py-2 rounded-xl text-sm font-medium
              text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition
              focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60
              dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                        >
                            Comments
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/users"
                            className="inline-block px-3 py-2 rounded-xl text-sm font-medium
              text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition
              focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60
              dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                        >
                            Users
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};
