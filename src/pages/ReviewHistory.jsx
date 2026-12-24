export default function ReviewHistory() {
  return (
    <div className="p-6 md:p-10">
      <p className="text-sm text-[#347C80] font-medium mb-2">
        YOUR ACTIVITY
      </p>
      <h1 className="text-3xl font-bold text-[#173B46]">
        Review History
      </h1>
      <p className="text-gray-500 mt-2">
        Browse and manage your previous code reviews.
      </p>

      <div className="mt-10 bg-white border border-[#E7E5DC] rounded-2xl p-8 text-center">
        <h2 className="text-lg font-semibold text-[#173B46]">
          No review history yet
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Your saved code reviews will appear here.
        </p>
      </div>
    </div>
  );
}
