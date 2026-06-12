import { IoIosArrowForward } from "react-icons/io";
import Layout from "../components/layouts/layout";
import { Link } from "react-router";
import ProductImage1 from "../assets/product1.png";

const Shop = () => {
  const products = [
    {
      id: 1,
      name: "Dummy product 1",
      image: ProductImage1,
      price: 100,
      crossPrice: 110,
    },
    {
      id: 2,
      name: "Dummy product 2",
      image: ProductImage1,
      price: 100,
      crossPrice: 110,
    },
    {
      id: 3,
      name: "Dummy product 3",
      image: ProductImage1,
      price: 120,
      crossPrice: 190,
    },
    {
      id: 4,
      name: "Dummy product 4",
      image: ProductImage1,
      price: 100,
      crossPrice: 110,
    },
    {
      id: 5,
      name: "Dummy product 5",
      image: ProductImage1,
      price: 150,
      crossPrice: 160,
    },
    {
      id: 6,
      name: "Dummy product 5",
      image: ProductImage1,
      price: 150,
      crossPrice: 160,
    },
    {
      id: 7,
      name: "Dummy product 5",
      image: ProductImage1,
      price: 150,
      crossPrice: 160,
    },
    {
      id: 8,
      name: "Dummy product 5",
      image: ProductImage1,
      price: 150,
      crossPrice: 160,
    },
  ];
  return (
    <>
      <Layout>
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
          <div className="flex gap-x-1 items-center text-sm">
            <Link>Home</Link>
            <IoIosArrowForward />
            <Link className="font-bold">Shop</Link>
          </div>
        </div>

        {/* Title */}

        <div className="max-w-360 lg:px-8 px-5 mx-auto">
          <div className="flex text-4xl text-green-400">Shop</div>
        </div>

        {/* Main Container */}

        <div className="max-w-360 lg:px-8 px-5 mx-auto">
          <div className="grid grid-cols-12 gap-5">
            {/* left side  */}
            <div className="col-span lg:col-span-2 pb-5">
              <div className="flex justify-between items-center mb-3 border-b border-gray-200 pb-3 pt-6">
                <span className="text-2xl font-bold">Filters</span>
                <span className="text-sm">Clear</span>
              </div>
              {/* category  */}
              <div className="font-bold mt-5 mb-2">Category</div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Topwear</span>
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Topwear</span>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Topwear</span>
              </div>

              {/* brands  */}
              <div className="font-bold mt-6 mb-2">Brands</div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Allen Solly</span>
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Puma</span>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Jockey</span>
              </div>

              {/* price  */}
              <div className="font-bold mt-6 mb-2">Price Range</div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Under $50</span>
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>$50 - $100</span>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  className="w-4 h-4 border border-gray-400"
                  type="checkbox"
                />
                <span>Above - $100</span>
              </div>
            </div>

            {/* right products side  */}
            <div className="col-span-12 lg:col-span-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                {products &&
                  products.map((product) => {
                    return (
                      <div key={product.id}>
                        <div className="bg-slate-100 overflow-hidden rounded-lg mb-3">
                          <img
                            src={product.image}
                            alt="Product"
                            className="object-cover w-full lg:h-[95] ease-in-out transition-transform duration-500 hover:scale-110"
                          />
                        </div>
                        <h3 className="text-lg text-gray-800 font-semibold">
                          {product.name}
                        </h3>
                        <p className="text-base text-gray-700 font-semiblod">
                          ${product.price}{" "}
                          <span className="line-through text-gray-500">
                            ${product.crossPrice}
                          </span>
                        </p>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Shop;
