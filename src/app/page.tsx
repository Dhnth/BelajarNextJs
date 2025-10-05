import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import Postlist from "@/components/Postlist";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
    <div className="main-heading">
      <h1>Selamat datang di NextJs News</h1>
      <p className="subtitle">Ini adalah web yang saya buat saat mengikuti pembelajaran video nextjs di channel youtube Dirumahrafif</p>
    </div>
    <Postlist posts={posts}/>
    </>
  );
}
