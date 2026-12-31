"use client";

import React from "react";

export function FloatingBanner({ onAccept, onDeny, onCustomise }) {
  return (
    <div
      className="focus-dark fixed inset-x-0 bottom-0 px-2 pb-2 lg:p-0"
      style={{ zIndex: "2000" }}
    >
      <div className="flex flex-col gap-3 border-2 border-black bg-white p-3 shadow-lg sm:max-lg:max-w-xl sm:max-lg:p-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:border-x-0 lg:border-b-0 lg:px-gutter lg:py-2">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-4">
          <div className="text-xl font-bold text-gray-900 lg:shrink-0 lg:text-base">
            We value your privacy
          </div>
          <div className="text-sm font-medium text-black">
            We use cookies to enhance your browsing experience and analyse our
            traffic. By clicking &quot;Accept All&quot;, you consent to our use
            of cookies.
          </div>
        </div>
        <div className="flex w-full gap-2 lg:w-auto lg:shrink-0">
          <button
            className="min-h-11 flex-1 cursor-pointer whitespace-nowrap border-2 border-gray-800 bg-white px-1 py-2 text-sm font-semibold text-black transition-colors duration-300 hover:bg-gray-200 sm:px-4"
            onClick={onCustomise}
          >
            Customise
          </button>
          <button
            className="min-h-11 flex-1 cursor-pointer whitespace-nowrap border-2 border-gray-800 bg-white px-1 py-2 text-sm font-semibold text-black transition-colors duration-300 hover:bg-gray-200 sm:px-4"
            onClick={onDeny}
          >
            Reject All
          </button>
          <button
            className="min-h-11 flex-1 cursor-pointer whitespace-nowrap border-2 border-gray-800 bg-black px-1 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-800 sm:px-4"
            onClick={onAccept}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
