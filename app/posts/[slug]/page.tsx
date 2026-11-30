import { getPostData, getSortedPostData } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";


export async function generateStaticParams() {
  const posts = getSortedPostData();
  return posts.map((post)=>(
    {
      slug : post.slug
    }
  ))
}

//Next.js 15버전부터  params와 searchParams가 비동기 Promise로 변경

//1. 페이지 컴포넌트 :  즉시 렌더링 가능한 정적 UI와 Suspense 경계만 담당
export default function PostPage({params} : { params : Promise<{slug : string}>}){
  return(
    <article className="max-w-2xl mx-auto p-6">
      <Link href='/'
        className="text-sm text-blue-500 hover:underline mb-6 inline-block">목록으로 돌아가기</Link>
      <Suspense fallback={<div>불러오는 중...</div>}>
        <PostContent  params = {params}/>
      </Suspense>
    </article>
  );
}
//2. 실제 데이터 를 렌더링하는 비동기 서버컴포넌트
async function PostContent({params} : { params :Promise<{slug : string}>}) {
  const {slug}  = await params;
  const postData = await getPostData(slug); 

  if(!postData){
    notFound()
  }
  return(
    <>
      <h1 className="text-3xl font-bold mb-2">{postData.title}</h1>
      <time className="block text-gray-500 text-sm mb-8">{postData.date}</time>
      <div   className="prose max-w-none leading-relaxed space-y-4"
       dangerouslySetInnerHTML={{__html : postData.contentHtml || ''}}>
      </div>
    </>
  )
  
}