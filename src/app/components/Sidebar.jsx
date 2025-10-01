"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logo from "../../public/assests/images/MainLogo.png";

const Sidebar = () => {
  const pathname = usePathname();

  // Hide sidebar on login and signup pages
  if (pathname === '/login' || pathname === '/signup') {
    return null;
  }

  const links = [
    { href: '/', label: 'Dashboard' },
    { href: '/floor', label: 'Floors' },
    { href: '/menu', label: 'Menu' },
    { href: '/employee', label: 'Employee' },
    { href: '/sales', label: 'Sales' }
  ];

  return (
    <div className="h-screen flex flex-col justify-between w-96 bg-gray-200 rounded-tr-[20px] rounded-br-[20px] text-primaryColor">
      <nav className="flex text-[1.3rem] flex-col justify-center items-center mb-[30px] p-2 gap-2 w-[100%] rounded">
        <Image src={logo} alt="foodyfie logo" className="p-[25px]" />

        {links.map(link => (
          <Link href={link.href} key={link.href} className="w-[100%]">
            <p
              className={`flex flex-col justify-center items-center p-2 gap-2 w-[100%] rounded 
                ${pathname === link.href ? 'bg-primaryColor text-white' : 'hover:bg-primaryColor'}`}
            >
              <span className={`${pathname === link.href ? 'text-white ' : 'text-backgroundColor'} text-[1.3rem]`}>
                {link.label}
              </span>
            </p>
          </Link>
        ))}
      </nav>

      <div className="flex text-[1.3rem] flex-col text-backgroundColor justify-center items-center mb-[30px] p-2 gap-2 w-[100%] hover:bg-primaryColor rounded">
        <button>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
