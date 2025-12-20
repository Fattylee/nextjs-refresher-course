import Link from "next/link";

export default function F1() {
  return (
    <div>
      F1 Page
      <div>
        <Link href={"/f3"}>Goto f3</Link>
      </div>
      <div>
        <Link href={"/docs/f2"}>Goto f2</Link>
      </div>
    </div>
  );
}
