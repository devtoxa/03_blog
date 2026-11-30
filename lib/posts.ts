import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { remark } from "remark";
import html from 'remark-html';


//process.cwd() Node.js 프로세스가 실행된 현재 디렉토리의 절대경로를 문자열로 변환
const postsDirectory = path.join(process.cwd(), 'posts')

export interface PostData {
  slug : string;
  title: string;
  date : string;
  description : string;
  contentHtml? :string;
}
//모든 게시글 목록 가져오기(날짜 최신순 정렬)
export function getSortedPostData(): PostData[] {
  const fileNames = fs.readdirSync(postsDirectory);  //   readFileSync
  const allPostsData = fileNames.map((fileName) => {
    //정규표현식 .(임의의 한 문자)  \.(마침표 . 을 의미함)
    // $ : 문자열의 끝  ==> 결과적으로 .md 를 공백으로 치환
  const slug = fileName.replace(/\.md$/, '');  
  const fullPath = path.join(postsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents) //마크다운파일 파싱

  return {
      slug,
      ...(matterResult.data as {title :string, date:string ,description: string})
   };
 });
 return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));

}

//특정 게시글 상세보기
export async function getPostData(slug:string) : Promise<PostData> {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath,'utf8');
  const matterResult = matter(fileContents);

  const processedContent = await remark()
     .use(html)
     .process(matterResult.content)
  const contentHtml = processedContent.toString();
  
  return{
    slug,
    contentHtml,
    ...(matterResult.data as {title :string, date:string ,description: string})
  }
}

