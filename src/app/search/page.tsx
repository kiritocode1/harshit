import { Suspense } from "react";
import SearchContent from "./SearchContent";

export default function SearchPage() {
	return (
		<Suspense
			fallback={
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<div className="mb-8">
						<h1 className="text-3xl font-bold text-gray-900 mb-2">Search Results</h1>
						<p className="text-gray-600">Loading...</p>
					</div>
					<div className="text-center py-12">
						<p className="text-gray-500">Loading search results...</p>
					</div>
				</div>
			}
		>
			<SearchContent />
		</Suspense>
	);
}
