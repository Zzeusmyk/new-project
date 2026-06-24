import { Link } from "react-router-dom";
import Button from "../../components/Button";
import { Arrow } from "../../components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-7xl place-items-center px-5 text-center sm:px-8">
      <div>
        <p className="text-aurora text-7xl font-bold sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-content sm:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-content/55">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button size="lg" icon={<Arrow width={18} height={18} />}>Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
