"use client";

import React from "react";

const Greeting = () => {
  return (
    <div className="p-8 rounded-full bg-purple-500/20 border-2 border-purple-400 shadow-lg text-center backdrop-blur-md animate-float">
      <h2 className="text-3xl font-extrabold text-white tracking-wider">
        Greetings, Explorer!
      </h2>
      <p className="text-purple-200 mt-2 text-lg">
        The cosmos awaits your discovery.
      </p>
    </div>
  );
};

export default Greeting;
