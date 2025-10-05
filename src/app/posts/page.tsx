import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "@/lib/api";
import Postlist from "@/components/Postlist";

export default async function Home() {
  const posts = await getAllPost();
  return (
    <>
    <div className="main-heading">
      <h2>Daftar Tulisan</h2>
      <p className="subtitle">Ini adalah web yang saya buat saat mengikuti pembelajaran video nextjs di channel youtube Dirumahrafif</p>
    </div>
    <Postlist posts={posts}/>
    </>
  );
}
