import React from 'react';
import { Mail, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-12 px-6 lg:px-12"
      style={{
        background: '#0a2547',
        borderTop: '1px solid rgba(207, 57, 24, 0.2)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img
              src="https://customer-assets.emergentagent.com/job_9e816f45-1351-483a-a408-ce4bb8721fcd/artifacts/akpwayew__Transparent%20logo.png"
              alt="MerSail AI"
              className="h-12 w-auto"
            />
            <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              The Operating System for International Trade. Automating supply chains with artificial intelligence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#F5F5F5' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="hover:text-[#CF3918] transition-colors duration-300"
                  style={{ color: 'rgba(245, 245, 245, 0.85)' }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#challenge"
                  className="hover:text-[#CF3918] transition-colors duration-300"
                  style={{ color: 'rgba(245, 245, 245, 0.85)' }}
                >
                  The Challenge
                </a>
              </li>
              <li>
                <a
                  href="#get-started"
                  className="hover:text-[#CF3918] transition-colors duration-300"
                  style={{ color: 'rgba(245, 245, 245, 0.85)' }}
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#F5F5F5' }}>
              Connect With Us
            </h4>
            <div className="flex gap-4">
              <a
                href="mailto:contact@mersail.ai"
                className="bg-[#041635] p-3 hover:bg-[#CF3918] transition-all duration-300"
                style={{ border: '1px solid rgba(207, 57, 24, 0.3)' }}
              >
                <Mail className="w-5 h-5" style={{ color: '#F5F5F5' }} />
              </a>
              <a
                href="#"
                className="bg-[#041635] p-3 hover:bg-[#CF3918] transition-all duration-300"
                style={{ border: '1px solid rgba(207, 57, 24, 0.3)' }}
              >
                <Linkedin className="w-5 h-5" style={{ color: '#F5F5F5' }} />
              </a>
              <a
                href="#"
                className="bg-[#041635] p-3 hover:bg-[#CF3918] transition-all duration-300"
                style={{ border: '1px solid rgba(207, 57, 24, 0.3)' }}
              >
                <Twitter className="w-5 h-5" style={{ color: '#F5F5F5' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 mt-8 text-center"
          style={{ borderTop: '1px solid rgba(207, 57, 24, 0.2)' }}
        >
          <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
            © {currentYear} MerSail AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;