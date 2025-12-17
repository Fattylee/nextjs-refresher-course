// ysiw{/[/(...
export default async function CatchAll({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (slug?.length === 2) {
    return (
      <div>
        Doc Level 2: {slug[0]} / {slug[1]}
      </div>
    );
  } else if (slug?.length === 1) {
    return <div>Doc Level 1: {slug[0]}</div>;
  }
  return <div>Doc Unknown CatchAll Slug</div>;
}
