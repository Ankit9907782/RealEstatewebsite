import React from 'react';
import { toast } from 'react-toastify';

export const Contact = () => {
  const [result, setResult] = React.useState("Send Message");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "080c4f73-470b-4712-bd53-8d60c38bfb85");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Send Message");
      event.target.reset();
      // setTimeout(() => {
      //   toast.success("Message sent successfully!");
      // }, 100);
      toast.success("Message sent successfully!");
      // event.target.reset(); 
    } else {
      console.log("Error", data);
      toast.success(data.message)
      setResult("");
    }
  };
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center" id='Contact'>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Contact <span className="text-blue-600">With Me</span>
      </h1>
      <p className="text-gray-600 mb-10">
        Ready to Make a Move? Let's Build Your Future Together
      </p>

      <form onSubmit={onSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg text-left">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              name='Name'
              placeholder="Enter Your Name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              placeholder="Enter Your Email"
              name='Email'
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            name="Message"
            placeholder="Type your message..."
            required
            rows="5"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
          >
            {result}
          </button>
        </div>
      </form>
    </div>
  );
};
