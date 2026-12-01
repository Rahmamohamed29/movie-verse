
import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 bg-stone-50 dark:bg-stone-950 transition-colors duration-300">

      <div className="text-center max-w-lg">

        <h1 className="text-8xl md:text-9xl font-extrabold text-stone-300 dark:text-stone-800 mb-4 tracking-wider">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold text-stone-800 dark:text-stone-100 mb-4">
          Page Not Found
        </h2>

        <p className="text-stone-600 dark:text-stone-400 mb-8 leading-7">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-block bg-stone-800 hover:bg-stone-700 dark:bg-stone-200 dark:hover:bg-stone-300 text-white dark:text-stone-900 font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-1"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
};

export default NotFound;
