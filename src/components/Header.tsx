import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";

function Header() {
  return (
    <header className="header">
        <nav>
            <div className="logo">
                <Link href="/">
                <Image src="https://www.citypng.com/public/uploads/preview/transparent-hd-newspaper-news-press-white-icon-701751695035114rnurowkkmr.png" alt="logo" width={30} height={30}/>
                </Link>
            </div>
        <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/posts">posts</Link>
        </div>
        <ThemeSwitcher/>
        </nav>
    </header>
  )
}

export default Header