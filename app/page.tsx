import { getSortedPostData } from "@/lib/posts";
import Link from "next/link";

export default function Home() {
  const allPostsData = getSortedPostData();

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">나만의 블로그</h1>
      <ul className="space-y-6">
        {
          allPostsData.map(({slug, date, title, description})=>(
            <li key ={slug} className="border-b pb-4">
              <Link href={`/posts/${slug}`} className="text-xl font-semibold text-blue-600 hover:underline">{title}</Link>
              <p className="text-sm text-gray-500 mt-1">{date}</p>
              <p className="text-gray-700 mt-2">{description}</p>
            </li>
          ))
        }
      </ul>
    </main>
  );
}
