// import React from "react";
// import { Link } from "react-router-dom";

// function Home() {
//   return (
//     <div className="font-sans text-gray-600 w-full h-full">
//       <div className="relative">      {/* Background Video */}
//         <video 
//           autoPlay 
//           loop 
//           muted 
//           playsInline 
//           className="absolute inset-0 w-full h-full object-cover -z-10"
//         >
//           <source src="/vedio/mp4/vecteezy_data-connection-and-the-internet-network-big-data-in-smart_21922496.mp4" type="video/mp4" />
//         </video>

//         {/* Overlay (to make text readable) */}
//         <div className="absolute inset-0 bg-black/80 -z-10"></div>


      

//       {/* Hero Section */}
//       <section className=" text-center pt-28 pb-16 px-6 overflow-hidden">


//         <p className="text-sm uppercase text-gray-600">Leading Cybersecurity Platform</p>
//         <h1 className="text-4xl md:text-5xl font-bold mt-4">
//           Master Cybersecurity Skills and Protect Digital Assets
//         </h1>
//         <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//           Learn practical cybersecurity techniques, ethical hacking, network security, and more from expert-led online courses.
//         </p>
//         <div className="mt-6 flex justify-center gap-4">
//           <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Read More</button>
//           <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">Join Now</button>
//         </div>
//       </section>

//       {/* Features */}
//       <section className=" py-16 ">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
//           {[
//             { title: "Hands-on Labs", desc: "Practice real-world scenarios in safe virtual environments." },
//             { title: "Stay Updated", desc: "Keep up with the latest threats, tools, and cybersecurity trends." },
//             { title: "Career Ready", desc: "Get industry-recognized skills and certifications." }
//           ].map((f, i) => (
//             <div key={i} className="p-6 rounded-xl text-center bg-white/0 backdrop-blur-md border border-white/30 shadow-lg  hover:scale-110">
//               <h3 className="text-xl font-semibold text-indigo-600">{f.title}</h3>
//               <p className="mt-3 text-gray-600">{f.desc} </p>
//             </div>
//           ))}
//         </div>
//       </section>
//       </div>

//       {/* Categories */}
//       <section className="py-16 bg-gray-50">
//         <h2 className="text-3xl font-bold text-center mb-10">Cybersecurity Topics</h2>
//         <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">
//           {[
//             "Ethical Hacking",
//             "Network Security",
//             "Penetration Testing",
//             "Cloud Security",
//             "Cyber Threat Intelligence",
//             "Incident Response"
//           ].map((c, i) => (
//             <Link 
//               key={i} 
//               to={c === "Ethical Hacking" ? "/split" : "#"}
//               className="p-6 bg-white shadow rounded-lg text-center hover:shadow-lg transition"
//             >
//               <h3 className="text-lg font-semibold">{c}</h3>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* Popular Courses */}
//       <section className="py-16 bg-white">
//         <h2 className="text-3xl font-bold text-center mb-10">Popular Cybersecurity Courses</h2>
//         <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
//           {[
//             { title: "Introduction to Ethical Hacking", rating: 4.7, learners: "5k", duration: "15 hrs" },
//             { title: "Network Security Essentials", rating: 4.6, learners: "4k", duration: "12 hrs" },
//             { title: "Cloud Security Fundamentals", rating: 4.5, learners: "3.5k", duration: "10 hrs" }
//           ].map((c, i) => (
//             <div key={i} className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
//               <h3 className="text-xl font-semibold">{c.title}</h3>
//               <p className="text-sm text-gray-600 mt-2">⭐ {c.rating} • {c.learners} learners • {c.duration}</p>
//               <p className="mt-3 text-lg font-bold text-indigo-600">Free</p>
//               <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
//                 Enroll Now
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Instructor CTA */}
//       <section className="py-16 bg-indigo-600 text-white text-center">
//         <h2 className="text-3xl font-bold">Become a Cybersecurity Instructor</h2>
//         <p className="mt-4 max-w-2xl mx-auto">
//           Share your expertise in cybersecurity with students worldwide and help build the next generation of security professionals.
//         </p>
//         <button className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100">
//           Start Teaching
//         </button>
//       </section>

//       {/* FAQ */}
//       <section className="py-16 bg-gray-50">
//         <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
//         <div className="max-w-4xl mx-auto space-y-6 px-6">
//           {[
//             { q: "Do I need prior experience?", a: "No, we have courses for beginners as well as advanced learners." },
//             { q: "Are certificates provided?", a: "Yes! Many courses offer certificates upon completion." },
//             { q: "Can I practice safely?", a: "Absolutely, our labs provide isolated environments for hands-on practice." }
//           ].map((faq, i) => (
//             <div key={i} className="p-6 bg-white rounded-lg shadow">
//               <h3 className="font-semibold text-lg">{faq.q}</h3>
//               <p className="mt-2 text-gray-600">{faq.a}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-400 py-8">
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
//           <p>© 2025 CyberLearn. All rights reserved.</p>
//           <div className="space-x-4 mt-4 md:mt-0">
//             <a href="#" className="hover:text-white">Privacy</a>
//             <a href="#" className="hover:text-white">Terms</a>
//             <a href="#" className="hover:text-white">Support</a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default Home;
// Home.jsx
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  // categories with route, level, and topicId
  const categories = [
    { title: "Ethical Hacking", route: "/split", level: "Level 1", topicId: 1 },
    { title: "Network Security", route: "/split", level: "Level 2", topicId: 26 },
    { title: "Penetration Testing", route: "#", level: null },
    { title: "Cloud Security", route: "#", level: null },
    { title: "Cyber Threat Intelligence", route: "#", level: null },
    { title: "Incident Response", route: "#", level: null },
  ];

  return (
    <div className="font-sans text-gray-600 w-full h-full">
      <div className="relative">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
        >
          <source
            src="/vedio/mp4/vecteezy_data-connection-and-the-internet-network-big-data-in-smart_21922496.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/80 -z-10"></div>

        {/* Hero Section */}
        <section className="text-center pt-28 pb-16 px-6 overflow-hidden">
          <p className="text-sm uppercase text-gray-300">Leading Cybersecurity Platform</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 text-white">
            Master Cybersecurity Skills and Protect Digital Assets
          </h1>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
            Learn practical cybersecurity techniques, ethical hacking, network security, and more from expert-led online courses.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Read More
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Join Now
            </button>
          </div>
        </section>

        {/* Features */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
            {[
              { title: "Hands-on Labs", desc: "Practice real-world scenarios in safe virtual environments." },
              { title: "Stay Updated", desc: "Keep up with the latest threats, tools, and cybersecurity trends." },
              { title: "Career Ready", desc: "Get industry-recognized skills and certifications." },
            ].map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl text-center bg-white/0 backdrop-blur-md border border-white/30 shadow-lg hover:scale-110"
              >
                <h3 className="text-xl font-semibold text-indigo-300">{f.title}</h3>
                <p className="mt-3 text-gray-200">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">Cybersecurity Topics</h2>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">
          {categories.map((c, i) =>
            c.route === "/split" && c.level ? (
              <Link
                key={i}
                to={c.route}
                state={{ level: c.level, topicId: c.topicId }}
                className="p-6 bg-white shadow rounded-lg text-center hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{c.level}</p>
              </Link>
            ) : (
              <div
                key={i}
                className="p-6 bg-white shadow rounded-lg text-center hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold">{c.title}</h3>
              </div>
            )
          )}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Popular Cybersecurity Courses</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {[
            { title: "Introduction to Ethical Hacking", rating: 4.7, learners: "5k", duration: "15 hrs" },
            { title: "Network Security Essentials", rating: 4.6, learners: "4k", duration: "12 hrs" },
            { title: "Cloud Security Fundamentals", rating: 4.5, learners: "3.5k", duration: "10 hrs" },
          ].map((c, i) => (
            <div
              key={i}
              className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-2">
                ⭐ {c.rating} • {c.learners} learners • {c.duration}
              </p>
              <p className="mt-3 text-lg font-bold text-indigo-600">Free</p>
              <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Instructor CTA */}
      <section className="py-16 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold">Become a Cybersecurity Instructor</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Share your expertise in cybersecurity with students worldwide and help build the next generation of security professionals.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100">
          Start Teaching
        </button>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
        <div className="max-w-4xl mx-auto space-y-6 px-6">
          {[
            { q: "Do I need prior experience?", a: "No, we have courses for beginners as well as advanced learners." },
            { q: "Are certificates provided?", a: "Yes! Many courses offer certificates upon completion." },
            { q: "Can I practice safely?", a: "Absolutely, our labs provide isolated environments for hands-on practice." },
          ].map((faq, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow">
              <h3 className="font-semibold text-lg">{faq.q}</h3>
              <p className="mt-2 text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
          <p>© 2025 CyberLearn. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
