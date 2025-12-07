export default async function ProductsDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;
  return <div>Products Details {productId}</div>;
}
