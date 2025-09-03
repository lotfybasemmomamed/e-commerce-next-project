"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import cartApi from "../../_utils/cartApi";
import {useApiCartItemsContext} from "../../_context/apiCartItemsContext"


function productDetailsCard({ item }) {
  const { user } = useUser();
  const router = useRouter();
    const {apiCartItems, setapiCartItems } = useApiCartItemsContext();

  async function handleAddToCart() {
    if (user) {
      const cartItem = {
        userName: user.fullName,
        email: user.primaryEmailAddress.emailAddress,
        products: item.id,
      };
     const cartItems = await cartApi.addToCart(cartItem);

      // ==========get api by user name============//
      const getApiCartByUserName_ = await cartApi.getApiCartByUserName(
        user.fullName
      );
      console.log("ApiCartByUserName",getApiCartByUserName_.data.data);
      setapiCartItems(getApiCartByUserName_.data.data);
      //========================//

    } else {
      router.push("/sign-in");
    }
  }
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg">
        <Image
          src={
            item.image?.url
              ? `http://localhost:1337${item.image.url}`
              : "/image.png"
          }
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-slate-900">{item.title}</h1>
          <span className="inline-block bg-teal-100 text-teal-800 text-xs font-semibold px-3 py-1 rounded-full">
            {item.catogory}
          </span>

          <p className="text-slate-700 leading-relaxed text-base">
            {item.description?.[0]?.children?.[0]?.text ?? "loading..."}
          </p>

          <div className="flex items-center space-x-2 text-teal-700">
            {item.instantDelivery ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="m6.72 5.66 11.62 11.62A8.25 8.25 0 0 0 6.72 5.66Zm10.56 12.68L5.66 6.72a8.25 8.25 0 0 0 11.62 11.62ZM5.105 5.106c3.807-3.808 9.98-3.808 13.788 0 3.808 3.807 3.808 9.98 0 13.788-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788Z"
                  clipRule="evenodd"
                />
              </svg>
            )}

            <p
              className={`text-sm ${
                item.instantDelivery ? "" : "line-through"
              }`}
              style={{ color: item.instantDelivery ? "teal" : "red" }}
            >
              Eligible for instant delivery
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline space-x-3">
            <span className="text-4xl font-bold text-teal-600">
              {Number(item.price) ? (item.price * 0.39).toFixed(2) : "N/A"}
            </span>
            <span className="text-base text-teal-500 line-through">
              {Number(item.price) ? item.price.toFixed(2) : "N/A"}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-white text-sm font-semibold hover:bg-teal-700 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default productDetailsCard;
