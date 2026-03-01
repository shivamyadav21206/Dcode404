import React from 'react';

import { FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FaXTwitter, FaHeadphones, FaRegMap } from 'react-icons/fa6';


const Contact = () => {
 const sendEmail = async (e) => {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  const data = {
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    country: formData.get("country"),
    message: formData.get("message"),
  };

  try {
    // send to google sheet
    await fetch("https://script.google.com/macros/s/AKfycbzPcMoHHOnX_arGVDdX0QKRW4AOKf3v1q8TRSq-Y0V8U6x8nGqyCqna0Ew8EVhJolzXVw/exec", {
      method: "POST",
      body: JSON.stringify(data),
    });

    // send email via web3forms
    formData.append("access_key", "676de35a-7202-4739-90f5-76d014962586");

    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    alert("Form submitted & saved in Google Sheet");
    form.reset();

  } catch (error) {
    console.log(error);
    alert("Error submitting form");
  }
};


  return (
    <div className='min-h-screen bg-white text-gray-800 py-10'>
      <div className='flex flex-col md:flex-row gap-5 max-w-7xl mx-auto px-4 md:px-6'>

        {/* Contact Form */}
        <form onSubmit={sendEmail} className="w-full md:basis-1/2 bg-[#F3F6FD] rounded-xl shadow-md space-y-6 pt-[78px] pr-[62px] pb-[62px] pl-[62px]">
          <h4 className="text-sm tracking-widest text-blue-500 font-medium uppercase">Contact</h4>
          <h2 className="text-4xl font-bold">Let's get in touch</h2>
          <p className="text-base text-gray-700">
            You can reach us anytime via{' '}
            <a href="mailto:dcode404.itservices@gmail.com" className="text-blue-700">dcode404.itservices@gmail.com</a>
          </p>

          <hr className="border-gray-400" />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="firstName" className="text-base font-medium mb-1">First Name</label>
              <input id="firstName" name="first_name" type="text" placeholder="First Name" className="p-1 border-gray-700 rounded-md bg-white" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="lastName" className="text-base font-medium mb-1">Last Name</label>
              <input id="lastName" name="last_name" type="text" placeholder="Last Name" className="p-1 border-gray-700 rounded-md bg-white" required />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-base font-medium mb-1">Email</label>
            <input id="email" name="email" type="email" placeholder="Your Email" className="p-1 border-gray-700 rounded-md w-full bg-white" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-base font-medium mb-1">Phone number</label>
              <div className="flex">
                <select name="country_code" className="p-1 border-gray-700 rounded-l-md bg-white">
                  <option value="+91">IN</option>
                  <option value="+1">US</option>
                </select>
                <input name="phone" type="text" placeholder="Your Number" className="p-1 border-gray-700 rounded-r-md w-full bg-white" required />
              </div>
            </div>
            <div className="flex flex-col">
              <label htmlFor="country" className="text-base font-medium mb-1">Country</label>
              <input id="country" name="country" type="text" placeholder="Your Country" className="p-1 border-gray-700 rounded-md bg-white" />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="message" className="text-base font-medium mb-1">Message</label>
            <textarea id="message" name="message" placeholder="Leave us a message...." className="p-2 border-gray-700 rounded-md w-full h-32 bg-white" required></textarea>
          </div>

          <input type="hidden" name="subject" value="New Contact Form Submission from Website" />
          <input type="hidden" name="from_name" value="DCode404 Website" />

          <div className="flex items-start space-x-2">
            <input type="checkbox" id="terms" className="mt-1" required />
            <label htmlFor="terms" className="text-base">
              You agree to our <a href="#" className='underline'>terms and conditions</a>.
            </label>
          </div>

          <button type="submit" className="bg-blue-600 text-white py-2 px-6 rounded-md w-full hover:bg-black transition-colors duration-300">
            Get Started
          </button>
        </form>

        {/* Statistics Display */}
        <div className="md:w-1/4 p-[50px] md:max-w-[300px] max-w-full bg-[#F3F6FD] rounded-xl shadow-sm flex flex-col justify-center items-start text-left space-y-12 w-full">
          <div>
            <h3 className="text-4xl font-semibold">400+</h3>
            <p className="text-base text-blue-600">Project Done Around World</p>
            <hr className="my-3 border-gray-300" />
          </div>
          <div>
            <h3 className="text-4xl font-semibold">99%</h3>
            <p className="text-base text-blue-600">Client Satisfaction</p>
            <hr className="my-4 border-gray-400" />
          </div>
          <div>
            <h3 className="text-4xl font-semibold">2 Mins</h3>
            <p className="text-base text-blue-600">Response Time</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="w-full md:w-1/4 p-6 sm:p-[30px] md:p-[50px] max-w-full sm:max-w-[300px] bg-[#F3F6FD] rounded-xl shadow-sm flex flex-col justify-center items-start text-left space-y-6 md:max-w-[300px]">
          <div className="space-y-2">
            <FaHeadphones className="text-blue-600 text-3xl pl-1" />
            <h4 className="text-base font-semibold">Contact Info</h4>
            <p className="text-blue-500 text-base cursor-pointer hover:text-blue-700">+91 9307874563</p>
            <p className="text-blue-500 text-base cursor-pointer hover:text-blue-700">dcode404.itservices@gmail.com</p>
            <hr className="my-5 border-gray-400" />
          </div>

          <div className="space-y-2">
            <FaRegMap className="text-blue-600 text-3xl pl-0" />
            <h4 className="text-base font-semibold">Visit our office</h4>
            <p className="text-base text-gray-600">1. Vijay Nagar Square,<br />Indore, Madhya Pradesh,<br />India, Pin-452010</p>
            <p className="text-base text-gray-600">2. Mabbi, Darbhanga, Bihar,<br />India, Pin-846005</p>
            <hr className="my-5 border-gray-400" />
            <br />
          </div>

          <div className="space-y-4 text-base">
            <a href="https://www.linkedin.com/in/d-code-it-services-861a5b359/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3">
              <FaLinkedin className="text-blue-600 text-base" />
              <span className="text-black">LinkedIn</span>
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3">
              <FaXTwitter className="text-blue-600 text-base" />
              <span className="text-black">Twitter</span>
            </a>
            <a href="https://www.instagram.com/d_code_404/?hl=en" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3">
              <FaInstagram className="text-blue-600 text-base" />
              <span className="text-black">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
