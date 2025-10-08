import React, { useState } from "react";

const ProductDetail = () => {
  const [mainImage, setMainImage] = useState("image 63.png");
  const [quantity, setQuantity] = useState(2);
  const [selectedColor, setSelectedColor] = useState("blue");
  const [selectedSize, setSelectedSize] = useState("M");

  const thumbnails = [
    "image 63.png",
    "Frame 895.png",
    "Frame 897.png",
    "Frame 919.png",
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Left: Thumbnails */}
      <div className="flex md:flex-col gap-4 order-2 md:order-1">
        {thumbnails.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`thumb${idx}`}
            onClick={() => setMainImage(src)}
            className={`w-24 h-24 object-cover rounded-lg cursor-pointer border-2 ${
              mainImage === src ? "border-red-500" : "border-transparent"
            } hover:opacity-80`}
          />
        ))}
      </div>

      {/* Center: Main Image */}
      <div className="order-1 md:order-2 flex justify-center items-center bg-gray-50 rounded-xl p-4">
        <img src={mainImage} alt="main" className="w-[400px] object-contain" />
      </div>

      {/* Right: Product Info */}
      <div className="order-3">
        <h2 className="text-2xl font-semibold mb-2">
          Havic HV G-92 Gamepad
        </h2>
        <div className="flex items-center gap-2 text-yellow-500 mb-1">
          {"★".repeat(4)} <span className="text-gray-400">★</span>
          <span className="text-gray-500 text-sm ml-1">(150 Reviews)</span>
          <span className="text-green-500 text-sm ml-2">In Stock</span>
        </div>

        <p className="text-2xl font-semibold mb-3">$192.00</p>
        <p className="text-gray-600 mb-4">
          PlayStation 5 Controller Skin High quality vinyl with air channel
          adhesive for easy bubble free install & mess free removal. Pressure
          sensitive.
        </p>

        {/* Colors */}
        <div className="mb-4">
          <p className="font-medium mb-2">Colours:</p>
          <div className="flex gap-3">
            <button
              onClick={() => setSelectedColor("blue")}
              className={`w-6 h-6 rounded-full border-2 ${
                selectedColor === "blue" ? "border-red-500" : "border-gray-300"
              } bg-blue-600`}
            />
            <button
              onClick={() => setSelectedColor("pink")}
              className={`w-6 h-6 rounded-full border-2 ${
                selectedColor === "pink" ? "border-red-500" : "border-gray-300"
              } bg-pink-400`}
            />
          </div>
        </div>

        {/* Sizes */}
        <div className="mb-4">
          <p className="font-medium mb-2">Size:</p>
          <div className="flex gap-2">
            {["XS", "S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`border rounded-md px-3 py-1 ${
                  selectedSize === s
                    ? "bg-red-500 text-white border-red-500"
                    : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & Buttons */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-1 text-xl hover:bg-gray-100"
            >
              −
            </button>
            <span className="px-4">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-1 text-xl hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <button className="bg-red-500 text-white px-8 py-2 rounded-md hover:bg-red-600">
            Buy Now
          </button>

          <button className="border border-gray-300 rounded-md p-2 hover:bg-gray-100">
            ♥
          </button>
        </div>

        {/* Delivery Info */}
        <div className="border rounded-lg divide-y divide-gray-200">
          <div className="flex items-center gap-3 p-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
              alt="delivery"
              className="w-6 h-6"
            />
            <div>
              <p className="font-medium text-sm">Free Delivery</p>
              <p className="text-sm text-gray-500">
                Enter your postal code for Delivery Availability
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/846/846449.png"
              alt="return"
              className="w-6 h-6"
            />
            <div>
              <p className="font-medium text-sm">Return Delivery</p>
              <p className="text-sm text-gray-500">
                Free 30 Days Delivery Returns. <span className="underline">Details</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
