import Link from "next/link";
import Counter from "./counter";

type Props = {
  params: Promise<{
    productId: string;
  }>;
};
const getmetadata = async ({ params }: Props) => {
  // const productId = (await params).productId;
  const { productId } = await params;
  const res = await new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          title: `Product ${productId} Details`,
          description: `This is the details page for product ${productId}`,
        }),
      3000
    )
  );
  return res;
};
export { getmetadata as generateMetadata };
export default async function ProductsDetails({ params }: Props) {
  const productId = (await params).productId;
  return (
    <>
      <div>Products Details {productId}</div>
      <Counter />
      <Link href={`/products/${productId}`} />
    </>
  );
}
