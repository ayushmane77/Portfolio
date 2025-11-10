

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, XCircle,Github, Linkedin } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const Contacts = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.target);
    formData.append("access_key", import.meta.env.VITE_FORM_TOKEN);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setLoading(false);

    if (data.success) {
      toast.custom(
        <div className="flex items-center gap-3 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl shadow-md animate-fadeIn">
          <CheckCircle className="text-green-500" size={20} />
          <span>✅ Form submitted successfully!</span>
        </div>,
        { duration: 3000 }
      );
      event.target.reset();
    } else {
      toast.custom(
        <div className="flex items-center gap-3 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl shadow-md animate-fadeIn">
          <XCircle className="text-red-500" size={20} />
          <span>❌ Something went wrong. Please try again.</span>
        </div>,
        { duration: 3000 }
      );
    }
  };

  return (
    <>
      {/* Toast Notifications */}
      <Toaster position="top-center" reverseOrder={false} />

      <section id="contacts" className="my-16 px-5 max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h1 className="text-4xl font-bold mb-12 max-md:text-2xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-fadeIn">
          --- Get in Touch ---
        </h1>

        {/* Contact Container */}
        <div className="flex flex-wrap md:flex-nowrap justify-between items-start gap-10 p-6 bg-white/5 backdrop-blur-md rounded-3xl shadow-lg border border-gray-200/20 hover:shadow-purple-300/40 transition-shadow duration-500">

          {/* LEFT SIDE - Contact Info */}
          <div className="flex-1 flex flex-col items-start text-left space-y-5 animate-slideInLeft">
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
              Let’s Talk 👋
            </h2>
            <p className="text-white leading-relaxed">
              I’m currently available for new projects. Feel free to reach out for collaborations or just a friendly chat — I’d love to hear from you!
            </p>

            <div className="space-y-4 mt-3">
              <div className="flex items-center gap-3 text-white hover:text-purple-600 transition-colors duration-300">
                <Mail className="w-5 h-5" />
                <p>ayushmane145@gmail.com</p>
              </div>
              <div className="flex items-center gap-3 text-white hover:text-purple-600 transition-colors duration-300">
                <Phone className="w-5 h-5" />
                <p>+91 9324288387</p>
              </div>
              <div className="flex items-center gap-3 text-gray-white hover:text-purple-600 transition-colors duration-300">
                <MapPin className="w-5 h-5" />
                <p>Navi Mumbai, India</p>
              </div>
              <div className="flex items-center gap-3 text-gray-white hover:text-purple-600 transition-colors duration-300">
                <Github className="w-5 h-5" />
                <a href="https://github.com/ayushmane77">https://github.com/ayushmane77</a>
              </div>
              <div className="flex items-center gap-3 text-gray-white hover:text-purple-600 transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
                <a href="https://www.linkedin.com/in/ayush-mane-4a6363298/"> https://www.linkedin.com/in/ayush-mane-4a6363298/</a>
              </div>
              <div className="flex items-center gap-3 text-gray-white hover:text-purple-600 transition-colors duration-300">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAyVBMVEUAAAD////4nxu0srG4trVmZGT9ohv/qBz/phwAAAO/v7+goKAAAAednZ2ZmZkEBATJycnt7e2QkJDn2s3p490QEBB4eHiIiIj29vbd3d2mpqbumhyMWxGjaRQQCwV3TRDYjRzKhBsbEgezdRgdHR0nJyfmlRyAVBBLS0s8PDy7eAtkQhJWOQ5CLA2VYBTunSzWw68uHgqMUwAiFghXV1cwMDA3JQrBn3p2RgDnuITmyq3roD7duZLgwaDw9/5OPivGrJH56NhJJgDzNCWWAAAE8UlEQVR4nO2ba1vaMBiGW4S0IB4QwQMUSqNVi4c52UF3dP//R62hqCR50zUhTbqtz6d9qLvu6+7bHF8c5//J5XA4PLMNQWfYc0n2L22DrGXXXaXXso3ymh33LVe2YVZZZ3I7tmmy7K4zub1KlNW2S2doG8hhPaU5sk3Ee6oCFOfJPbY+KPCe3BPbw/oBz2S9zgFPbtMyE+RpyzLTX+Npzy7TaQXfHeSpWXviAnmyvWSBvrvaE58dgKn2xAfyVMVx/DBM5m2LTJCn/gghr4GvbTHx68zU0wg10qBREllhEnhqZPFRYGGeAevplYnYmt2YZoLeXX+dKaVqTO0zHdJMhOrWNlP/jmFK4xmkguZgzlMmyxhVUU+ZKzMjKbSm64Oelq4CE0wynpYjloE3CHlK62kVO66gMbN/54c4GI8DHCIfrKtymaDv7l0c3K9muuhjEAO2ynUFenpPzb1R0OCxyqwryFOHO+y5AWSV5wr67joD/rn7GV9ZaFwOU/EzjAlA5QdljKLgHgHwRHIfQq70U8md9UxmQLVrX8lAnvYFnkgeeFco7uplkj8TA1yhC61MoKc/rMF5VwjrZFI7O+RcoUTj+1PxRBIxrhDW9/2p780ZVxqXoaqeSKKQotK25zqCPBXeZ0ZrY7uvrc5bx4Anib9/c4XCB01M5wBTM2fMBKiwl8pCvp9MNDE5+5t5WmYexKMQX2s7WgCK3Pb5uLPHvzxpT9rD71xEaxVzueqpjk8lhhvK7XtyHLaiKuDJWTBM1i+pSToMVBWaaQYnNNOObSCSBV1SJ8Ii/zA83VLI6ZGC+iEtalf0XGur2VSBSv9KvmuBWQOfi5iUiLJ0pKnoOhdtp87VkYgt2fYqeoFwKnjqaANRKZTs10PPMQeCp5Rq/C2ycwT98Qn6oD5sxiT9/sxALeSgekWgzjaE6og+akHoQhdV5M5Ghb4le7fLDAmCpxabfX2y3XH0svNYtEQ42ICquS278GCmGeHgq07V3JZeNDLb0BPRcwMy+SlFoTn8nFm65HRsXrYUotbAy2xEe1VYeDotGqoCWz4SduMgmpSNhtuLChd6BrPgdu1VWKez+xnxCsZgzjioKtQVcDdr3xU7gJJsy/4nN1M8wxcf9VGxW3cSyWb88chDCHmxxstR6HBYxlUXvzYvaTzah678i9dVF68dWWt0BVEVddXG1EWIrjPrdGnCj1ZF66od0JczOu+Rm4quupi9MNIINQBO0wu4Yj01UKL1FlnFVRd73CWkVigFV+2Av67V3ZsAVXvemoH3lEZ37yfoSjxeAZ5KaQ6CXIlWfZAnnSP6ayRcMWNmxqT303vJXlFXIFMZnpZUkCueKkqAVqVZeU2M0Hj16TP9zDSGPJV5gwK8wcO72XW08tCO5jOg0axMTyRAM8cj8uPk9mI6vbhNYg9oySvXEwnv6gk1Vs2UcE9l2Z7SDLi6ehI3nmZjgbZr9pyw32A+FJoZQOJdPeZBecZ+7EC56n3JgdK8hMrL2Xq1f81hMlNPL3mj+pbnqay5Bc5g1Yj6Pc+TV0prZ15+/Hx+7n/N6UNH8dwwUppfiQ/3n2dIXmL8ZzPLzENgnsuQUGjt11iTaQjNdcgLp1b7Km5wOFqb8tJ/jsJA47GPYqL5GMeklcz3USPE47nJoSk/3Ukazb3BderUqVOnTp06derUqVPnH81vaOZa00PgPlsAAAAASUVORK5CYII=" className="w-5 h-5" />
                <a href="https://leetcode.com/u/helloayush77/">https://leetcode.com/u/helloayush77/</a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Contact Form */}
          <div className="flex-1 w-full animate-slideInRight">
            <form
              className="flex flex-col gap-5  p-6 rounded-2xl "
              onSubmit={onSubmit}
            >
              <div className="text-left">
                <label className="block font-semibold text-white mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full p-3 rounded-lg bg-gray-600  focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-400 transition-all"
                />
              </div>

              <div className="text-left">
                <label className="block font-semibold text-white mb-1">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full p-3 rounded-lg border bg-gray-600  focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-400 transition-all"
                />
              </div>

              <div className="text-left">
                <label className="block font-semibold text-white mb-1">Your Message</label>
                <textarea
                  name="message"
                  required
                  placeholder="Type your message..."
                  rows="5"
                  className="w-full p-3 rounded-lg border bg-gray-600  focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-400 transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 mt-3 text-white font-semibold rounded-xl shadow-md transition-transform duration-300 ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 hover:scale-105"
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacts;
