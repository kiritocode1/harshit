import { Suspense } from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { searchProducts, Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

function SearchContent() {
	const searchParams = useSearchParams();
	const query = searchParams.get("q") || "";
	const [products, setProducts] = useState<Product[]>([]);

	useEffect(() => {
		if (query) {
			const results = searchProducts(query);
			setProducts(results);
		} else {
			setProducts([]);
		}
	}, [query]);

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">Search Results</h1>
				{query && (
					<p className="text-gray-600">
						{products.length} result{products.length !== 1 ? "s" : ""} for &quot;{query}&quot;
					</p>
				)}
			</div>

			{query ? (
				products.length > 0 ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{products.map((product) => (
							<ProductCard
								key={product.id}
								product={product}
							/>
						))}
					</div>
				) : (
					<div className="text-center py-12">
						<p className="text-gray-500">No products found for &quot;{query}&quot;</p>
					</div>
				)
			) : (
				<div className="text-center py-12">
					<p className="text-gray-500">Enter a search term to find products</p>
				</div>
			)}
		</div>
	);
}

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
