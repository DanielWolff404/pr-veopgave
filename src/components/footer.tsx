"use client";
import React, { useState, useEffect } from "react";
import TextArea from "./TextArea";
import TextFields from "./TextFields";
import Button from "./Button";

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setCurrentStep(1);
    setFormData({ name: "", email: "", message: "" });
    setStatus("");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleNextStep = () => {
    if (formData.name && formData.email) {
      setIsAnimatingOut(true);
      setTimeout(() => {
        setCurrentStep(2);
        setIsAnimatingOut(false);
      }, 500); // Match animation duration
    } else {
      alert("Please fill in your name and email.");
    }
  };

  const handlePrevStep = () => {
    setIsAnimatingOut(true);
    setTimeout(() => {
      setCurrentStep(1);
      setIsAnimatingOut(false);
    }, 500); // Match animation duration
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form Submitted:", formData);
    setStatus("Message sent successfully!");
    setTimeout(() => {
      handleCloseModal();
    }, 2000);
  };

  return (
    <>
      <footer className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-end p-4 bg-transparent">
        <Button
          onClick={handleOpenModal}
          className="bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:scale-105 transform transition-transform duration-300"
        >
          Contact Us
        </Button>
      </footer>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl max-w-lg w-full mx-4 p-8 shadow-2xl relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            
            {status ? (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">{status}</h2>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold mb-2 text-white text-center">
                  Get in Touch
                </h2>
                <p className="text-center text-gray-400 mb-6">Step {currentStep} of 2</p>

                <form
                  onSubmit={handleSubmit}
                  className={`space-y-6 ${
                    isAnimatingOut ? "animate-slide-out-left" : "animate-slide-in-right"
                  }`}
                >
                  {currentStep === 1 && (
                    <>
                      <div>
                        <label className="block text-gray-400 text-sm font-bold mb-2">
                          Name
                        </label>
                        <TextFields
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full bg-gray-900/50 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 text-sm font-bold mb-2">
                          Email
                        </label>
                        <TextFields
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className="w-full bg-gray-900/50 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button
                          type="button"
                          onClick={handleNextStep}
                          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-2 px-6 rounded-full hover:opacity-90 transition-opacity"
                        >
                          Next
                        </Button>
                      </div>
                    </>
                  )}

                  {currentStep === 2 && (
                    <>
                      <div>
                        <label className="block text-gray-400 text-sm font-bold mb-2">
                          Message
                        </label>
                        <TextArea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Your message..."
                          className="w-full bg-gray-900/50 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                          rows={5}
                        />
                      </div>
                      <div className="flex justify-between items-center pt-4">
                        <Button
                          type="button"
                          onClick={handlePrevStep}
                          className="bg-gray-600 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-500 transition-colors"
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-2 px-6 rounded-full hover:opacity-90 transition-opacity"
                        >
                          Submit
                        </Button>
                      </div>
                    </>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;