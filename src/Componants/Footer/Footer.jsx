import React from "react";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-green-600">LeafGo</h2>
          <p className="mt-2 text-sm">
            Your personal plant health assistant. Track, care, and grow with
            ease.
          </p>
        </div>

        {/* Company */}
        <div>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Careers</a>
        </div>

        {/* Support */}
        <div>
          <h6 className="footer-title">Support</h6>
          <a className="link link-hover">FAQs</a>
          <a className="link link-hover">Help Center</a>
          <a className="link link-hover">Terms & Policy</a>
        </div>

        {/* Newsletter */}
        <div>
          <h6 className="footer-title">Newsletter</h6>
          <p className="text-sm mb-2">Stay updated with new features!</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
            />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} PlantCare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
