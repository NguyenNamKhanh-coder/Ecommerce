const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 mt-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-8">

        {/* Cột 1 - Subscribe */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Exclusive</h2>
          <p className="mb-3 text-gray-300">Subscribe</p>
          <p className="mb-4 text-gray-400 text-sm">Get 10% off your first order</p>
          <div className="flex items-center border border-gray-500 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-3 py-2 w-full focus:outline-none text-sm"
            />
            <button className="bg-red-600 px-4 py-2">→</button>
          </div>
        </div>

        {/* Cột 2 - Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <p className="text-gray-400 text-sm">
            111 Bijoy sarani, Dhaka,<br /> DH 1515, Bangladesh.
          </p>
          <p className="text-gray-400 text-sm mt-2">exclusive@gmail.com</p>
          <p className="text-gray-400 text-sm mt-1">+88015-88888-9999</p>
        </div>

        {/* Cột 3 - Account */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Account</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Cột 4 - Quick Link */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
          <ul className="space-y-2 text-gray-400 text-sm mb-6">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>

          {/* App download */}
          <p className="text-sm text-gray-300 mb-2">Download App</p>
          <img src="download-appstore.png" alt="App Store" className="w-32 mb-2" />
          <img src="png-transparent-google-play-store-logo-google-play-app-store-android-wallets-text-label-logo.png" alt="Google Play" className="w-32" />

          {/* Social media icons */}
          <div className="flex gap-4 mt-4 text-gray-400 text-xl">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-linkedin-in"></i>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © Copyright Rimel 2022. All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
