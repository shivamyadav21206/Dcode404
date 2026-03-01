import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const countries = [
  { name: "India", code: "91" },
  { name: "United States", code: "1" },
  { name: "United Kingdom", code: "44" },
  { name: "Canada", code: "1" },
  { name: "Australia", code: "61" },
];

const indianCities = [
  "Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad",
  "Pune", "Kolkata", "Ahmedabad", "Jaipur", "Surat",
];

const AppointmentBook = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    countryCode: "91",
    phone: "",
    email: "",
    city: "",
    date: "",
    time: "",
    duration: "30",
  });

  const [meetLink, setMeetLink] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMeetLink = `https://meet.google.com/${Math.random().toString(36).substring(2, 7)}`;
    setMeetLink(newMeetLink);

    const message = `Hello, this is ${formData.firstName} ${formData.lastName} from ${formData.city}. I have booked an appointment on ${formData.date} at ${formData.time} for ${formData.duration} minutes. Here's the Google Meet link: ${newMeetLink}`;

    const whatsappNumber = `${formData.countryCode}${formData.phone}`;
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="max-w-2xl mx-auto mt-16 bg-white shadow-2xl rounded-xl p-8 border border-blue-200">

      {/* 🔙 Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium underline"
      >
        ← Go Back
      </button>

      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Book Your Appointment
      </h2>

      {/* Section: Personal Info */}
      <h3 className="text-xl font-semibold text-gray-700 mb-2">Personal Info</h3>
      <hr className="mb-4 border-gray-300" />
      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            className="input-style"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            className="input-style"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className="input-style"
            required
          >
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name} (+{country.code})
              </option>
            ))}
          </select>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="input-style"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="input-style w-full"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Section: Appointment Details */}
        <h3 className="text-xl font-semibold text-gray-700 mt-10 mb-2">
          Appointment Details
        </h3>
        <hr className="mb-4 border-gray-300" />

        <select
          name="city"
          value={formData.city}
          onChange={handleChange}
          className="input-style w-full"
          required
        >
          <option value="">Select City</option>
          {indianCities.map((city, index) => (
            <option key={index} value={city}>{city}</option>
          ))}
        </select>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="date"
            name="date"
            className="input-style"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            className="input-style"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>

        <select
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          className="input-style w-full"
          required
        >
          <option value="15">15 Minutes</option>
          <option value="30">30 Minutes</option>
          <option value="45">45 Minutes</option>
          <option value="60">1 Hour</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Book Now
        </button>
      </form>

      {meetLink && (
        <div className="mt-6 text-center">
          <p className="text-green-600 font-semibold mb-2">Google Meet Link:</p>
          <a
            href={meetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline break-words"
          >
            {meetLink}
          </a>
        </div>
      )}
    </div>
  );
};

export default AppointmentBook;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AppointmentBook = () => {
//   const navigate = useNavigate(); // for navigating back

//   const initialState = {
//     name: "",
//     email: "",
//     service: "",
//     date: "",
//     time: "",
//     message: ""
//   };

//   const [formData, setFormData] = useState(initialState);
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // You can handle API submission here
//     console.log("Form submitted:", formData);
//     setSubmitted(true);
//     setFormData(initialState); // reset form after submit
//   };

//   return (
//     <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
//       {/* 🔙 Go Back Button */}
//       <button
//         type="button"
//         onClick={() => navigate(-1)}
//         className="text-blue-600 hover:text-blue-800 font-medium underline mb-4"
//       >
//         ← Go Back
//       </button>

//       <h2 className="text-2xl font-semibold mb-4 text-center">Book an Appointment</h2>

//       {submitted ? (
//         <p className="text-green-600 text-center font-medium mb-4">Appointment booked successfully!</p>
//       ) : (
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             required
//           />

//           <input
//             type="text"
//             name="service"
//             placeholder="Service Required"
//             value={formData.service}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             required
//           />

//           <input
//             type="date"
//             name="date"
//             value={formData.date}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             required
//           />

//           <input
//             type="time"
//             name="time"
//             value={formData.time}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             required
//           />

//           <textarea
//             name="message"
//             placeholder="Additional Notes"
//             value={formData.message}
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded"
//             rows="3"
//           ></textarea>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Book Appointment
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default AppointmentBook;
