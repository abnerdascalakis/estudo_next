import Link from "next/link"
export function Navbar() {
    return (
        <header className= "flex px-2 py-4 bg-zinc-900 text-white">
            <div className="flex items-center justify-between w-full mx-auto">
                <div> teste.jsx</div>

                <nav>
                <ul className="flex items-center justify-center gap-2">
                    <li> 
                      <Link href="/">home</Link>

                    </li>
                    <li>
                      <Link href="/posts">post</Link>
                    </li>

                    <li>
                      <Link href="/dashboard">dashboard</Link>
                    </li>

                    <li>
                      <Link href="/contatos">contatos</Link>
                    </li>

                  


                    </ul>
                </nav>
            </div>
        </header>
    )
}