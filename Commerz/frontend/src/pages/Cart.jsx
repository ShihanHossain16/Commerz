import React from "react";
import Layout from "../components/layouts/layout";
import { Link } from "react-router";
import { IoIosArrowForward } from "react-icons/io";
import ProductImage1 from "../assets/product1.png";

const Cart = () => {
  return (
    <Layout>
      {/* bredcumbs  */}
      <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
        <div className="flex gap-x-1 items-center text-sm">
          <Link>Home</Link>
          <IoIosArrowForward />
          <Link className="font-bold">Cart</Link>
        </div>
      </div>
      {/* Title */}

      <div className="max-w-360 lg:px-8 px-5 mx-auto">
        <div className="flex text-4xl text-green-400">Cart</div>
      </div>

      <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
        <div className="grid grid-cols-12 gap-5">
          {/* cart items */}
          <div className="lg:col-span-9 col-span-12">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left">Product</th>
                  <th className="px-3 py-2 ext-center">Qty</th>
                  <th className="px-3 py-2 ext-center">Total</th>
                </tr>
              </thead>
              <thead>
                <tr>
                  <th className="py-3 text-left">
                    <div className="flex gap-4">
                      <div className="bg-slate-50 p-2 rounded-md">
                        <img src={ProductImage1} alt="" className="w-15" />
                      </div>
                      <div className="flex flex-col">
                        <h2 className="text-gray-800 font-semibold">
                          Nice white jacked for women
                        </h2>
                        <div className="flex gap-3 items-center pt-3">
                          <div className="text-gray-500 font-semibold">
                            $100
                          </div>
                          <div className="bg-gray-300 flex justify-center items-center px-2 py-1 rounded-md">
                            XL
                          </div>
                        </div>
                        <Link className="text-red-400 text-sm mt-3">
                          Remove
                        </Link>
                      </div>
                    </div>
                  </th>
                  <th className="px-3 py-2 text-center align-top">
                    <div className="flex rounded-md mx-auto w-25 items-center justify-center px-2 py-1 border border-gray-200">
                      <div className="w-5">-</div>
                      <div className="w-10">1</div>
                      <div className="w-5">+</div>
                    </div>
                  </th>
                  <th className="px-3 py-2 ext-center align-top">$100</th>
                </tr>
              </thead>
            </table>
          </div>
          {/* summery */}
          <div className="lg:col-span-3 col-span-12">
            <div className="bg-gray-50 rounded-md p-3">
              <h2 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-3">
                Summary
              </h2>
              <div className="flex justify-between">
                <div className="text-gray-800 ">Subtotal</div>
                <div className="text-gray-800">$100</div>
              </div>
              <div className="flex pt-3">
                <Link className="bg-green-400 px-3 py-2.5 w-full text-center text-md rounded-md text-gray-800 hover:bg-gray-800 hover:text-white">
                  Proceed To Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
