
import React from 'react';
import { LogoIcon, TwitterIcon, InstagramIcon, FacebookIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-gray-400">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <LogoIcon />
              <span className="text-2xl font-bold text-white">Best Shot</span>
            </a>
            <p className="text-sm">The ultimate 3D golf simulator in your pocket.</p>
            <div className="flex gap-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-lime-400"><TwitterIcon /></a>
                <a href="#" className="text-gray-400 hover:text-lime-400"><InstagramIcon /></a>
                <a href="#" className="text-gray-400 hover:text-lime-400"><FacebookIcon /></a>
            </div>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 gap-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul>
                <li className="mb-2"><a href="#features" className="hover:text-lime-400">Features</a></li>
                <li className="mb-2"><a href="#download" className="hover:text-lime-400">Download</a></li>
                <li className="mb-2"><a href="#" className="hover:text-lime-400">Updates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul>
                <li className="mb-2"><a href="#" className="hover:text-lime-400">About Us</a></li>
                <li className="mb-2"><a href="#" className="hover:text-lime-400">Contact</a></li>
                <li className="mb-2"><a href="#" className="hover:text-lime-400">Privacy Policy</a></li>
                <li className="mb-2"><a href="#" className="hover:text-lime-400">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Best Shot Studios. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
