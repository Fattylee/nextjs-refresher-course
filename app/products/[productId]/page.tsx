type Props = {
  params: Promise<{
    productId: string;
  }>;
};
const getmetadata = async ({ params }: Props) => {
  // const productId = (await params).productId;
  const { productId } = await params;
  return {
    title: `Product ${productId} Details`,
    description: `This is the details page for product ${productId}`,
  };
};
export { getmetadata as generateMetadata };
export default async function ProductsDetails({ params }: Props) {
  const productId = (await params).productId;
  return <div>Products Details {productId}</div>;
}
