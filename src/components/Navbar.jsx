import { useEffect, useState } from 'react'

const SearchBar = () => (
  <label className="input input-bordered flex items-center gap-2">
    <input type="search" className="grow" placeholder="Search..." />
  </label>
)

export default function Navbar() {
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 0)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = (
    <>
      <li><a>Home</a></li>
      <li><a>Course</a></li>
      <li><a>Contact</a></li>
      <li><a>About</a></li>
      <li className="lg:hidden mt-2"><SearchBar /></li>
    </>
  )

  return (
    <div className={`fixed top-0 w-full z-10 ${sticky ? 'shadow-md bg-base-200' : 'bg-base-100'}`}>
      <div className="navbar md:px-10">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} className="btn btn-ghost lg:hidden">☰</div>
            <ul className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">{nav}</ul>
          </div>
          <a className="text-2xl font-bold">BookStore</a>
        </div>
        <div className="navbar-end space-x-4">
          <div className="hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{nav}</ul>
          </div>
          <div className="hidden lg:block"><SearchBar /></div>
          <button className="btn btn-neutral">Login</button>
        </div>
      </div>
    </div>
  )
}