import React from "react";

const relatedProducts = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    price: "$192.00",
    oldPrice: "$210.00",
    image: "g92-2-500x500 1.png",
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    price: "$96.00",
    oldPrice: "$120.00",
    image: "ak-900-01-500x500 1.png",
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: "$370.00",
    oldPrice: "$400.00",
    image: "g27cq4-500x500 1.png",
  },
  {
    id: 4,
    name: "RGB Liquid CPU Cooler",
    price: "$160.00",
    oldPrice: "$190.00",
    image: "gammaxx-l240-argb-1-500x500 1.png",
  },
];

const RelatedItems = () => {
  return (
    <div className="max-w-screen-xl mx-auto px-10 py-14">
      <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-l-4 border-red-500 pl-3">
        Related Items
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {relatedProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-all duration-200 group"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
              <button className="absolute top-3 right-3 bg-white/90 text-gray-700 px-2 py-1 text-sm rounded shadow hover:bg-red-500 hover:text-white transition-all">
                ♥
              </button>
            </div>

            <div className="mt-4">
              <h3 className="font-semibold text-gray-800 truncate">
                {item.name}
              </h3>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-red-500 font-bold">{item.price}</span>
                <span className="text-gray-400 line-through text-sm">
                  {item.oldPrice}
                </span>
              </div>
              <button className="mt-3 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-all">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedItems;
