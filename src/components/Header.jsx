import { useState } from "react";
import logo from "/assets/Header/logo.png";
import { HiBars3 } from "react-icons/hi2";
import { RxCross1 } from "react-icons/rx";
import { GoArrowUpRight } from "react-icons/go";
import { IoMdArrowDropdown } from "react-icons/io";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BrainCircuit } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50 font-poppins">
      <div className="max-w-screen-xl mx-auto px-7 flex justify-between items-center py-3">
        {/* Logo */}
        <a href="/">
          <img src={logo} alt="Logo" className="w-[200px] h-[60px]" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-10 relative">
          <a href="/" className="hover:text-blue-600">Home</a>

          {/* Services Mega Menu */}
          <div className="relative group">
            <button  onClick={() => {
      window.location.href = "/service";
    }} className="flex items-center py-2 w-full cursor-pointer hover:text-blue-600">
              Services <IoMdArrowDropdown className="ml-2 hover:text-blue-600"  onClick={(e) => {
      e.stopPropagation(); // prevent parent click
      setIsServicesOpen(!isServicesOpen);
      setIsCompanyOpen(false);
    }}/>
            </button>
             {isServicesOpen && (
            <div className="fixed left-0 top-[80px] w-full bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-40">
              <div className="max-w-screen-xl mx-auto px-6 py-8 flex justify-between gap-8">
                <div className="grid grid-cols-2 gap-5 w-3/4">
                  {["Website", "AI ML", "App", "Desktop App", "CRM Solution", "Software"].map((title, i) => {
                    const icons = [
                      "service-icon-3.svg",
                      "brain-circuit.svg",
                      "service-icon-1.svg",
                      "service-icon-4.svg",
                      "crm.png",
                      "hwd-icon-3.svg"
                    ];
                    return (
                      <a key={i} href="/service" className="flex gap-3 items-center bg-gray-50 hover:bg-gray-100 p-3 rounded-lg transition">
                        <img src={`/assets/Header/${icons[i]}`} alt={title} className="w-10 h-10 bg-blue-50 px-2 rounded" />
                        <div className="text-sm">
                          <h2 className="font-semibold">{title}</h2>
                          <p className="text-gray-500 text-xs ">Development</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
                <div className="w-1/4 bg-blue-50 p-4 rounded-md text-center">
                  <img src="/assets/Header/chatbot.jpg" alt="Chatbot" className="w-full rounded mb-3" />
                  <h2 className="text-md font-semibold mb-1">Chatbot Integration</h2>
                  <p className="text-sm text-gray-600 mb-2">Integrate AI chatbot in your website</p>
                  <a href="/contact" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700">Contact Us</a>
                </div>
              </div>
              <div className="border-t px-6 py-3 flex justify-between items-center max-w-screen-xl mx-auto">
                <div className="flex gap-4 text-blue-600 text-lg">
                  <a href="https://x.com/wemakesite_com" target="_blank" rel="noreferrer"><FaXTwitter /></a>
                  <a href="https://www.instagram.com/d_code_404/?hl=en" target="_blank" rel="noreferrer"><FaInstagram /></a>
                  <a href="https://www.linkedin.com/in/d-code-it-services-861a5b359/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                </div>
                <a href="/plan" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 text-sm">See Plans</a>
              </div>
            </div>
            )}
          </div>

          <a href="/portfolio" className="hover:text-blue-600">Portfolio</a>

          {/* Company Mega Menu */}
          <div className="relative group">
             <button  onClick={() => {
      window.location.href = "/company";
    }}
 className="flex items-center py-2 w-full cursor-pointer hover:text-blue-600">
              Company <IoMdArrowDropdown className="ml-2 hover:text-blue-600" onClick={(e) => {
      e.stopPropagation(); // prevent parent click
      setIsCompanyOpen(!isCompanyOpen);
      setIsServicesOpen(false);
    }}/>
            </button>
             {isCompanyOpen && (
            <div className="fixed left-0 top-[80px] w-full bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-40">
              <div className="max-w-screen-xl mx-auto px-6 py-8 flex justify-between gap-8">
                <div className="grid grid-cols-2 gap-8 w-3/4">
                  <div>
                    <h2 className="text-md font-semibold mb-4">Company</h2>
                    {['Plans', 'Blog', 'Partners', 'About Us'].map((title, i) => (
                      <a key={i} href="/company" className="block text-sm text-gray-700 hover:underline mb-2">{title}</a>
                    ))}
                  </div>
                  <div>
                    <h2 className="text-md font-semibold mb-4">Our Customized Services</h2>
                    {["Website Development", "App Development", "AI-ML Development", "Desktop Development", "CRM Development", "Software Development", "IT Support"].map((service, i) => (
                      <a key={i} href="/service" className="block text-sm text-gray-700 hover:underline mb-2">{service}</a>
                    ))}
                  </div>
                </div>
                <div className="w-1/4 bg-blue-50 p-4 rounded-md text-center">
                  <img src="/assets/Header/iphone-13-1.jpg" alt="Mobile" className="w-full rounded mb-3" />
                  <h2 className="text-md font-semibold mb-1">Solution in your hand</h2>
                  <p className="text-sm text-gray-600 mb-2">Develop IT solutions based on the analysis phase.</p>
                  <a href="/service" className="text-blue-600 text-sm underline">View more</a>
                </div>
              </div>
              <div className="border-t px-6 py-3 flex justify-between items-center max-w-screen-xl mx-auto">
                <div className="flex gap-4 text-blue-600 text-lg">
                  <a href="https://x.com/wemakesite_com" target="_blank" rel="noreferrer"><FaXTwitter /></a>
                  <a href="https://www.instagram.com/d_code_404/?hl=en" target="_blank" rel="noreferrer"><FaInstagram /></a>
                  <a href="https://www.linkedin.com/in/d-code-it-services-861a5b359/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                </div>
                <a href="/plan" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 text-sm">See Plans</a>
              </div>
            </div>
             )}
          </div>

          <a href="/faq" className="hover:text-blue-600">FAQ</a>
          <a href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">Contact Us</a>
        </nav>

        {/* Contact & WhatsApp */}
        <div className="hidden xl:flex items-center gap-6">
          <div className="h-8 w-[2px] bg-gray-400"></div>
          <div className="text-sm">
            <a href="tel:+919307874563" className="text-blue-600 flex items-center gap-1">
              Call Us <GoArrowUpRight />
            </a>
            <div>+91 9307874563</div>
          </div>
          <div className="h-8 w-[2px] bg-gray-400"></div>
          <a
            href="http://wa.me/+919307874563"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25d369] text-white px-4 py-2 rounded-full flex items-center space-x-2"
          >
            <span className="text-sm font-bold">Join Us</span>
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968841.png" alt="WhatsApp" className="w-6 h-6" />
          </a>
        </div>
        {/* Mobile Toggle */}
        <div className="xl:hidden flex items-center gap-3">
        <a
        href="http://wa.me/+919307874563"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25d366] hover:bg-[#1ebe5b] p-2 rounded-full"
        >
        <img
          src="https://cdn-icons-png.flaticon.com/512/5968/5968841.png"
          alt="WhatsApp"
          className="w-7 h-7"
        />
        </a>
          <span
            className="text-3xl text-blue-600 cursor-pointer bg-[rgb(19,81,216,0.1)] p-2 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <RxCross1 /> : <HiBars3 />}
          </span>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
  <div className="xl:hidden fixed top-[72px] left-0 w-[80%] h-[calc(100vh-72px)] bg-white overflow-y-auto px-4 pr-6 pb-6 z-40 shadow-md">

          <a href="/" className="block py-2">Home</a>

          {/* Services Dropdown */}
          <div>
            <button  onClick={() => {
      window.location.href = "/service";
    }} className="flex items-center py-2 w-full cursor-pointer">
              Services <IoMdArrowDropdown className="ml-2"  onClick={(e) => {
      e.stopPropagation(); // prevent parent click
      setIsServicesOpen(!isServicesOpen);
      setIsCompanyOpen(false);
    }}/>
            </button>

            {isServicesOpen && (
              <div className="max-h-[70vh] overflow-y-scroll pr-2 scrollbar-hide">
                <div className="bg-gray-50 p-4 rounded-lg space-y-2 min-w-[350px]">
                  {["Website", "AI ML", "App", "Desktop App", "CRM Solution", "Software"].map((title, i) => {
                    const icons = [
                      "service-icon-3.svg",
                      "brain-circuit.svg",
                      "service-icon-1.svg",
                      "service-icon-4.svg",
                      "crm.png",
                      "hwd-icon-3.svg"
                    ];
                    return (
                      <a key={i} href="/service" className="flex gap-3 items-center bg-white hover:bg-gray-100 p-2 rounded transition">
                        <img src={`/assets/Header/${icons[i]}`} alt={title} className="w-8 h-8 bg-blue-50 px-2 rounded" />
                        <div className="text-sm">
                          <h2 className="font-semibold">{title}</h2>
                          <p className="text-gray-500 text-xs">Development</p>
                        </div>
                      </a>
                    );
                  })}
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <img src="/assets/Header/chatbot.jpg" alt="Chatbot" className="w-[300px] mx-auto rounded mb-2" />
                    <h2 className="text-md font-semibold">Chatbot Integration</h2>
                    <p className="text-sm text-gray-600 mb-2">Integrate AI chatbot in your website</p>
                    <a href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded-full block w-fit mx-auto text-sm">Contact Us</a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a href="/portfolio" className="block py-2">Portfolio</a>

          {/* Company Dropdown */}
          <div>
            <button  onClick={() => {
      window.location.href = "/company";
    }}
 className="flex items-center py-2 w-full cursor-pointer">
              Company <IoMdArrowDropdown className="ml-2" onClick={(e) => {
      e.stopPropagation(); // prevent parent click
      setIsCompanyOpen(!isCompanyOpen);
      setIsServicesOpen(false);
    }}/>
            </button>

            {isCompanyOpen && (
              <div className="overflow-x-auto max-h-[70vh] overflow-y-auto pr-2">
                <div className="bg-gray-50 p-4 rounded-lg space-y-3 min-w-[350px]">
                  <div>
                    <h2 className="text-md font-semibold mb-2">Company</h2>
                    {['Plans', 'Blog', 'Partners', 'About Us'].map((title, i) => (
                      <a key={i} href="/company" className="block text-sm text-gray-700 hover:underline mb-1">{title}</a>
                    ))}
                  </div>
                  <div>
                    <h2 className="text-md font-semibold mb-2">Our Customized Services</h2>
                    {["Website Development", "App Development", "AI-ML Development", "Desktop Development", "CRM Development", "Software Development", "IT Support"].map((service, i) => (
                      <a key={i} href="/service" className="block text-sm text-gray-700 hover:underline mb-1">{service}</a>
                    ))}
                  </div>
                  <div className="bg-blue-50 p-3 rounded text-center mt-3">
                    <img src="/assets/Header/iphone-13-1.jpg" alt="Mobile" className="w-[300px] mx-auto rounded mb-2" />
                    <h2 className="text-md font-semibold">Solution in your hand</h2>
                    <p className="text-sm text-gray-600 mb-2">Develop IT solutions based on the analysis phase.</p>
                    <a href="/service" className="text-blue-600 text-sm underline">View more</a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a href="/faq" className="block py-2">FAQ</a>
          <a href="/contact" className="block mt-2 bg-blue-600 text-white py-2 px-5 rounded-full w-fit text-sm">Contact Us</a>
        </div>
      )}
    </header>
  );
};

export default Header;
