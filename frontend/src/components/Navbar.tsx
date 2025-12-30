import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className='flex justify-center p-4 bg-neutral-800 text-white gap-6'>
      <NavLink
        to='/'
        className={({ isActive }) =>
          isActive
            ? 'rounded-md bg-gray-950/50 px-3 py-2 text-sm font-medium text-white'
            : 'rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white'
        }
        end
      >
        Upload
      </NavLink>

      <NavLink
        to='/gallery'
        className={({ isActive }) =>
          isActive
            ? 'rounded-md bg-gray-950/50 px-3 py-2 text-sm font-medium text-white'
            : 'rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white'
        }
      >
        Gallery
      </NavLink>
    </nav>
  );
}