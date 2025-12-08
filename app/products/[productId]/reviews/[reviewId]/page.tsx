import { notFound } from "next/navigation";

export default async function Reviews({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) % 2 === 0) {
    return notFound();
  }
  return (
    <div>
      Reviews for a particular product
      <h1>Product ID: {productId}</h1>
      <h2>Review ID: {reviewId}</h2>
    </div>
  );
}
