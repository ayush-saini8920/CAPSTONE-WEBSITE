import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="flex flex-col gap-3 text-sm text-gray-500">
          <span className="hover:underline cursor-pointer">Audio and Subtitles</span>
          <span className="hover:underline cursor-pointer">Media Center</span>
          <span className="hover:underline cursor-pointer">Privacy</span>
          <span className="hover:underline cursor-pointer">Contact Us</span>
        </div>
        <div className="flex flex-col gap-3 text-sm text-gray-500">
          <span className="hover:underline cursor-pointer">Audio Description</span>
          <span className="hover:underline cursor-pointer">Investor Relations</span>
          <span className="hover:underline cursor-pointer">Legal Notices</span>
        </div>
        <div className="flex flex-col gap-3 text-sm text-gray-500">
          <span className="hover:underline cursor-pointer">Help Center</span>
          <span className="hover:underline cursor-pointer">Jobs</span>
          <span className="hover:underline cursor-pointer">Cookie Preferences</span>
        </div>
        <div className="flex flex-col gap-3 text-sm text-gray-500">
          <span className="hover:underline cursor-pointer">Gift Cards</span>
          <span className="hover:underline cursor-pointer">Terms of Use</span>
          <span className="hover:underline cursor-pointer">Corporate Information</span>
        </div>
      </div>
      <div className="text-gray-600 text-xs text-center">
        © 1997-2026 CineStream, Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
