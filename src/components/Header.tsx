
import { Search, Heart, ShoppingCart, User } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-white border-b shadow-sm">
      <div className="bg-black text-white text-sm py-2 text-center">
        Summer Sale For All Swim Suits And Free Express Delivery — OFF 50%!
        <span className="underline cursor-pointer ml-1"> Shop Now</span>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        <h1 className="text-2xl font-bold cursor-pointer">Exclusive</h1>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-black">Home</a>
          <a href="#" className="hover:text-black">Contact</a>
          <a href="#" className="hover:text-black">About</a>
          <a href="#" className="hover:text-black">Sign Up</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center border rounded-full px-3 py-1 bg-gray-50">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent outline-none text-sm w-48"
            />
            <Search size={18} className="text-gray-500" />
          </div>

          <button aria-label="favorites"><Heart size={20} /></button>
          <button aria-label="cart"><ShoppingCart size={20} /></button>
          <button aria-label="account"><User size={20} /></button>

          <select className="text-sm border-none outline-none bg-transparent cursor-pointer">
            <option>EN</option>
            <option>VI</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
