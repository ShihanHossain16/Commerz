import React, { useEffect, useState } from "react";
import Layout from "../components/layouts/layout";
import { Link } from "react-router";
import { IoIosArrowForward } from "react-icons/io";
import ProductImage1 from "../assets/product1.png";

const Product = () => {
  const gallery = [
    {
      id: 1,
      url: ProductImage1,
    },
    {
      id: 2,
      url: ProductImage1,
    },
    {
      id: 3,
      url: ProductImage1,
    },
  ];

  const [mainImage, setMainImage] = useState(null);

  const handleGallery = (item) => {
    setMainImage(item);
  };

  useEffect(() => {
    if (gallery) {
      setMainImage(gallery[0]);
    }
  }, []);

  return (
    <Layout>
      <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
        <div className="flex gap-x-1 items-center text-sm">
          <Link>Shop</Link>
          <IoIosArrowForward />
          <Link className="font-bold">Good Product for men</Link>
        </div>
      </div>
      <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
        <div className="grid grid-cols-12 gap-6">
          <div className="lg:col-span-5 col-span-12">
            <div className="grid grid-cols-12">
              {/* main image */}
              <div className="col-span-10">
                <img
                  className="w-full bg-slate-50"
                  src={mainImage?.url}
                  alt=""
                />
              </div>
              {/* small image */}
              <div className="col-span-2">
                {gallery &&
                  gallery.map((item) => {
                    return (
                      <Link key={item.id}>
                        <img
                          onClick={() => handleGallery(item)}
                          className="w-full"
                          src={item.url}
                          alt=""
                        />
                      </Link>
                    );
                  })}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 col-span-12">
            {/* product info  */}
            <div className="font-bold text-2xl text-gray-800">
              Good product for men{" "}
            </div>

            {/* price  */}
            <div className="font-blod text-lg mt-3">
              $100 <span className="text-gray-500 font-normal line-through">$150</span>
            </div>

            {/* descrition  */}

            <div className="text-base text-gray-500 mt-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Consectetur, sequi!
            </div>
            {/* size  */}

            <div className="text-lg font-bold mt-3">Select size</div>

            <div className="flex gap-x-2 mt-2">
              <div className="bg-gray-100 hover:bg-gray-800 hover:text-white rounded-md w-10 h-10 text-center flex justify-center items-center cursor-pointer">
                S
              </div>
              <div className="bg-gray-100 hover:bg-gray-800 hover:text-white rounded-md w-10 h-10 text-center flex justify-center items-center cursor-pointer">
                L
              </div>
              <div className="bg-gray-100 hover:bg-gray-800 hover:text-white rounded-md w-10 h-10 text-center flex justify-center items-center cursor-pointer">
                X
              </div>
              <div className="bg-gray-100 hover:bg-gray-800 hover:text-white rounded-md w-10 h-10 text-center flex justify-center items-center cursor-pointer">
                XL
              </div>
            </div>

            {/* cart  */}
            <div className="mt-8 border-b border-gray-200 pb-10">
              <Link className="bg-green-400 px-3 py-5 text-md rounded-md text-gray-800">
              Add To Cart
            </Link>
            </div>

            <div className="flex flex-col text-gray-500 mt-5">
              <p>100% Cotton</p>
              <p>Money Back guarantee</p>
              <p>Cash on delivery is available on this product.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Product;
