export default async function ArticleDetails({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { articleId } = await params;
  const { lang } = await searchParams;
  return (
    <>
      <div>ArticleDetails Title: {articleId}</div>
      <div>ArticleDetails Language: {lang}</div>
    </>
  );
}
