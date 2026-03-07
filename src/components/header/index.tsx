import { BiLogOut } from "react-icons/bi"
import { Link } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from '../../services/firebaseConnection'

export function Header() {
    
    async function handleLogOut() {
        await signOut(auth);
    }

    return(
        <header className='w-full max-w-2xl mt-4 px-1'>
            <nav className="w-full bg-white h-12 flex items-center justify-between rounded-md px-3">
                <div className="flex gap-4 font-medium ">
                    <Link className="transition-transform hover:scale-95" to='/'>
                    Home
                    </Link>
                    <Link className="transition-transform hover:scale-95"  to='/admin'>
                    Links
                    </Link>
                    <Link className="transition-transform hover:scale-95" to='/admin/social'>
                    Redes Sociais
                    </Link>
                </div>

                <button onClick={handleLogOut} className="cursor-pointer transition-transform hover:scale-95">
                    <BiLogOut size={28} color="#db2629"/>
                </button>
            </nav>
           
        </header>
    )
}