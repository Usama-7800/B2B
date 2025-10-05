import {
  Camera,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const FooterColumn = ({ title, links }) => (
  <div className="mb-8 md:mb-0">
    <h5 className="font-bold mb-4 text-white text-lg">{title}</h5>
    <ul className="space-y-2 text-sm">
      {links.map((link, index) => (
        <li key={index}>
          <Link
            to="#"
            className="text-gray-300 hover:text-orange-400 transition-colors"
          >
            {link.text}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  const columns = [
    {
      title: "Get support",
      links: [
        { text: "Help Center" },
        { text: "Live chat" },
        { text: "Check order status" },
        { text: "Refunds" },
        { text: "Report abuse" },
      ],
    },
    {
      title: "Payments and protections",
      links: [
        { text: "Safe and easy payments" },
        { text: "Money-back policy" },
        { text: "On-time shipping" },
        { text: "After-sales protections" },
        { text: "Product monitoring services" },
      ],
    },
    {
      title: "Source on Alibaba.com",
      links: [
        { text: "Request for Quotation" },
        { text: "Membership program" },
        { text: "Sales tax and VAT" },
        { text: "Alibaba.com Reads" },
      ],
    },
    {
      title: "Sell on Alibaba.com",
      links: [
        { text: "Start selling" },
        { text: "Seller Central" },
        { text: "Become a Verified Supplier" },
        { text: "Partnerships" },
        { text: "Download the app for suppliers" },
      ],
    },
    {
      title: "Get to know us",
      links: [
        { text: "About Alibaba.com" },
        { text: "Corporate responsibility" },
        { text: "News center" },
        { text: "Careers" },
      ],
    },
  ];

  const paymentLogos = [
    "https://placehold.co/50x20/1e293b/ffffff?text=ID+Check",
    "https://placehold.co/50x20/1e293b/ffffff?text=Secure",
    "https://placehold.co/50x20/1e293b/ffffff?text=VISA",
    "https://placehold.co/50x20/1e293b/ffffff?text=MasterCard",
    "https://placehold.co/50x20/1e293b/ffffff?text=PayPal",
    "https://placehold.co/50x20/1e293b/ffffff?text=ApplePay",
    "https://placehold.co/50x20/1e293b/ffffff?text=GPay",
    "https://placehold.co/50x20/1e293b/ffffff?text=T%26T",
  ];

  const socialIcons = [
    { Icon: Facebook },
    { Icon: Twitter },
    { Icon: Linkedin },
    { Icon: Instagram },
    { Icon: Youtube },
    { Icon: Clock },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 font-sans mt-8 pt-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* --- Main Links Grid --- */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 md:gap-4 lg:gap-8 border-b border-gray-700 pb-8">
          {columns.map((col, index) => (
            <FooterColumn key={index} title={col.title} links={col.links} />
          ))}

          {/* Stay Connected */}
          <div className="md:hidden lg:block">
            <h5 className="font-bold mb-4 text-white text-lg">
              Stay Connected
            </h5>
            <div className="flex flex-wrap md:flex-nowrap gap-2 justify-center items-center space-x-3">
              {socialIcons.map((item, index) => (
                <Link
                  key={index}
                  to="#"
                  className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
                >
                  <item.Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* --- Payment Logos and Social Media --- */}
        <div className="py-8 border-b border-gray-700 flex flex-col lg:flex-row justify-between items-start lg:items-center">
          <div className="flex flex-wrap gap-3 mb-6 lg:mb-0">
            {paymentLogos.map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Payment Logo"
                className="h-5 object-contain rounded-sm"
              />
            ))}
          </div>

          <div className="hidden md:block lg:hidden">
            <h5 className="font-bold mb-3 text-white text-lg">
              Stay Connected
            </h5>
            <div className="flex space-x-3">
              {socialIcons.map((item, index) => (
                <Link
                  key={index}
                  to="#"
                  className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
                >
                  <item.Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* --- App and Extensions --- */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <p className="text-sm text-gray-400">
              Add{" "}
              <Link
                to="#"
                className="font-semibold text-gray-200 hover:text-orange-400"
              >
                Alibaba Lens
              </Link>{" "}
              to Chrome
            </p>
            <Link
              to="#"
              className="inline-flex items-center px-4 py-2 bg-orange-500 text-white font-bold rounded-full text-sm shadow-md hover:bg-orange-600 transition-colors"
            >
              <Camera className="w-4 h-4 mr-2" />
              Alibaba Lens
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <p className="text-sm text-gray-400 whitespace-nowrap">
              Trade on the go with the{" "}
              <Link
                to="#"
                className="font-semibold text-gray-200 hover:text-orange-400"
              >
                Alibaba.com app
              </Link>
            </p>
            <div className="flex space-x-2">
              <Link to="#">
                <img
                  src="https://placehold.co/110x35/1e293b/ffffff?text=App+Store"
                  alt="App Store"
                  className="h-9 w-auto rounded-md"
                />
              </Link>
              <Link to="#">
                <img
                  src="https://placehold.co/110x35/1e293b/ffffff?text=Google+Play"
                  alt="Google Play"
                  className="h-9 w-auto rounded-md"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* --- Affiliates and Legal --- */}
        <div className="py-6 text-xs text-gray-400">
          <div className="text-center mb-4">
            <span className="font-semibold text-gray-200">Affiliates: </span>
            {[
              "Aliexpress",
              "1688.com",
              "Tmall Taobao World",
              "Alipay",
              "Lazada",
              "Taobao Global",
              "Trendyol",
              "Europages",
            ].map((name, index) => (
              <React.Fragment key={index}>
                <Link to="#" className="hover:text-orange-400 mx-1">
                  {name}
                </Link>
                {index < 8 && <span className="text-gray-600"> | </span>}
              </React.Fragment>
            ))}
          </div>

          <div className="text-center mb-4 space-x-4">
            {[
              "Policies and rules",
              "Legal Notice",
              "Product Listing Policy",
              "Intellectual Property Protection",
              "Privacy Policy",
              "Terms of Use",
              "Integrity Compliance",
            ].map((name, index) => (
              <Link key={index} to="#" className="hover:text-orange-400">
                {name}
              </Link>
            ))}
          </div>

          <p className="text-center text-gray-500 space-x-2">
            <span>© 1999-2025 Alibaba.com, Inc. All rights reserved.</span>
            <span>杭州阿里巴巴国际站技术有限公司</span>
            <span className="text-gray-600">|</span>
            <span>浙公网安备33010002000366</span>
            <span className="text-gray-600">|</span>
            <span>浙ICP备9024067534号-3</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
