import UserProfileButton from "./user-profile-button"
import NavButton from "./navbar-button"


const Navbar = () => {
    return (
        <nav className="border-b border-zinc-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-800">
            <div className="flex items-center justify-between">
                <NavButton />
                <UserProfileButton />
            </div>
        </nav>
    )
}

export default Navbar
