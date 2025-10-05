import Link from "next/link"
import {Post} from"@/types/post";

interface PostlistProps {

  posts : Post[]
}


function Postlist({posts}:PostlistProps) {

  return (
    <div className="post-list">
      {
        posts.map((post) => (
          <div className="post-item" key={post.id}>
            <h2>
              <Link href={`posts/${post.id}`}>
              {post.title}
              </Link>
            </h2>
          </div>
        ))
      }
    </div>
  )
}

export default Postlist