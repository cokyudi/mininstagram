import { Link } from "react-router-dom";

export default function NoImages() {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-gray-500">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 mb-4 opacity-60"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5l4.5-4.5 3 3L21 6M3 19.5h18"
        />
      </svg>
      <p className="text-lg font-semibold">No images uploaded yet</p>
      <p className="text-sm text-gray-400 mt-1">
        Go to {' '}
        <Link
          to="/"
          className="font-medium text-[#EB0A1E] hover:underline"
        >
          Upload Page
        </Link>{' '}
        to add your first image.
      </p>
    </div>
  );
}