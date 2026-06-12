import React from "react";
import Layout from "../components/layouts/layout";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router";
import ProductImage1 from "../assets/product1.png";

const Checkout = () => {
  return (
    <Layout>
      <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
        <div className="flex gap-x-1 items-center text-sm">
          <Link>Home</Link>
          <IoIosArrowForward />
          <Link className="font-bold">Checkout</Link>
        </div>
      </div>

      {/* Title */}

      <div className="max-w-360 lg:px-8 px-5 mx-auto pb-5">
        <div className="flex text-4xl text-green-400">Checkout</div>
      </div>

      {/* Main Container */}
      <div className="max-w-360 lg:px-8 px-5 mx-auto pb-5">
        <div className="grid grid-cols-12 gap-5">
          {/* billing form  */}
          <div className="lg:col-span-8 col-span-12">
            <div className="shadow-lg rounded-md px-6 py-5 border border-gray-100">
              <h2 className="text-2xl text-gray-800 font-semibold pb-3 border-b border-gray-200 mb-3">
                Billing Details
              </h2>
              <form className="space-y-3">
                <div>
                  <input
                    placeholder="Enter Name"
                    className="w-full border border-gray-200 rounded-md px-3 py-3"
                    type="text"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      placeholder="Enter Email"
                      className="w-full border border-gray-200 rounded-md px-3 py-3"
                      type="text"
                    />
                  </div>
                  <div>
                    <input
                      placeholder="Enter Phone"
                      className="w-full border border-gray-200 rounded-md px-3 py-3"
                      type="number"
                    />
                  </div>
                </div>
                <div>
                  <textarea
                    placeholder="Enter Address"
                    rows={3}
                    className="w-full border border-gray-200 rounded-md px-3 py-3"
                    type="text"
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      placeholder="Enter City"
                      className="w-full border border-gray-200 rounded-md px-3 py-3"
                      type="text"
                    />
                  </div>
                  <div>
                    <input
                      placeholder=" State"
                      className="w-full border border-gray-200 rounded-md px-3 py-3"
                      type="text"
                    />
                  </div>
                </div>
                <div>
                  <input
                    placeholder="Zip Code"
                    className="w-full border border-gray-200 rounded-md px-3 py-3"
                    type="text"
                  />
                </div>
              </form>
            </div>
          </div>
          {/* cart summary  */}
          <div className="lg:col-span-4 col-span-12">
            <div className="rounded-md bg-gray-50 p-5 shadow-md">
              <h2 className="text-2xl text-gray-800 font-semibold pb-3 border-b border-gray-200 mb-3">
                Order Summary
              </h2>
              <div className="grid grid-cols-12 gap-4 mb-4">
                {/* image  */}
                <div className="col-span-2">
                  <img
                    src={ProductImage1}
                    alt=""
                    className="w-full rounded-md bg-slate-50"
                  />
                </div>
                {/* title,size,qty  */}
                <div className="col-span-8">
                  <h3 className="text-gray-700 text-sm font-semibold">
                    Nice white jacked for women
                  </h3>
                  <div className="flex space-x-5 text-sm">
                    <div className="text-gray-600">
                      Size: <span className="text-gray-600">L</span>
                    </div>
                    <div className="text-gray-600">
                      Qty: <span className="text-gray-80">2</span>
                    </div>
                  </div>
                </div>
                {/* price  */}
                <div className="col-span-2 text-sm text-right">$100</div>
              </div>

              <div className="flex pb-3 text-gray-500 font-semibold justify-between">
                <div className="">Subtotal</div>
                <div className="">$200</div>
              </div>
              <div className="flex border-b border-gray-300 pb-5 text-gray-900 font-semibold justify-between">
                <div className="">Total</div>
                <div className="">$200</div>
              </div>
              <div className="text-lg text-gray-900 font-bold mt-5">
                Payment Method
              </div>

              <div className="flex mb-5 text-sm items-center text-gray-800 space-x-5 mt-3">
                <div className="space-x-2 items-center ">
                  <input type="radio" checked />
                  <span>COD</span>
                </div>
                <div className="space-x-2 items-center r">
                  <input type="radio" />
                  <span>Stripe</span>
                </div>
              </div>

              <button className="bg-green-400 px-5 font-semibold text-center py-2.5 w-full hover:bg-slate-900 hover:text-white rounded-md" data-sicover='true'>Place Order Securely</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
