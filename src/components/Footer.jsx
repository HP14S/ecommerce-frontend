import React from 'react';

const Footer = () => {
  return (
    <>
      <footer
        className="bg-yellow-100 px-8 mt-12 border-t border-gray-300 text-center"
        style={{
          paddingTop: '40px',
          paddingBottom: '20px',
          height:'200px'
        }}
      >
        <div className="text-lg text-gray-700 font-medium">
          &copy; {new Date().getFullYear()} MyShop. All rights reserved.
        </div>
        <ul className="flex justify-center gap-6 mt-4 text-sm text-gray-600">
          <li className="hover:text-blue-600 cursor-pointer">Privacy Policy</li>
          <li className="hover:text-blue-600 cursor-pointer">Terms of Service</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
        </ul>
      </footer>
    </>
  );
};

export default Footer;
