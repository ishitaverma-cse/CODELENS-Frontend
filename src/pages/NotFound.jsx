import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F3F2EC] flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-[#173B46]">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-[#173B46] mt-4">
          Page not found
        </h2>

        <p className="text-gray-500 mt-2">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 mt-7 bg-[#173B46] text-white px-5 py-3 rounded-xl hover:bg-[#245563]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
