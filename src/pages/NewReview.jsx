export default function NewReview() {
  return (
    <div className="p-6 md:p-10">
      <p className="text-sm text-[#347C80] font-medium mb-2">
        CODE ANALYSIS
      </p>
      <h1 className="text-3xl font-bold text-[#173B46]">
        New Review
      </h1>
      <p className="text-gray-500 mt-2">
        Submit your code for an in-depth AI-powered review.
      </p>

      <div className="mt-10 bg-white border border-[#E7E5DC] rounded-2xl p-8">
        <h2 className="text-lg font-semibold text-[#173B46]">
          Code review workspace
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Code editor and file upload functionality will be implemented
          in the upcoming development stages.
        </p>
      </div>
    </div>
  );
}
