"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { useUser } from "@clerk/clerk-react";
import cartApi from "../_utils/cartApi";
import { useApiCartItemsContext } from "../_context/apiCartItemsContext"; 



function Header() {
  const { user } = useUser();
  const [isLoagedIn, setIsLoagedIn] = useState(false);

  useEffect(() => {
    setIsLoagedIn(window.location.href.toString().includes("sign-in"));
  }, []);

   // ==========get number of product============//
   const [numberOfProducts,setNumberOfProducts] = useState(0)
     const { apiCartItems } = useApiCartItemsContext(); 

  
    useEffect(() => {
      
      const fetchCartItems = async () => {
          const getApiCartByUserName_ = await cartApi.getApiCartByUserName(user.fullName);
          console.log("getApiCartByUserName_ from header is:", getApiCartByUserName_.data.data)
      
        setNumberOfProducts(getApiCartByUserName_.data.data.length);
      };
      if(user){
fetchCartItems();
      }else{
        alert("Please Await Some Second")
      }
  
    }, [user,apiCartItems]); 
    // ========== end get number of product============//

  return (
    !isLoagedIn && (
      <header className="bg-white shadow-md">
        <div className="mx-auto flex h-16 max-w-screen-xl items-center gap-8 px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Image src="/logo.svg" width={30} height={30} alt="logo" />
          </Link>

          <div className="flex flex-1 items-center justify-end md:justify-between">
            <nav aria-label="Global" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm">
                <li>
                  <Link
                    className="text-gray-500 transition hover:text-gray-500/75"
                    href="/"
                  >
                    {" "}
                    Home{" "}
                  </Link>
                </li>

                <li>
                  <a
                    className="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Explore{" "}
                  </a>
                </li>

                <li>
                  <a
                    className="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Projects{" "}
                  </a>
                </li>

                <li>
                  <a
                    className="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    About Us{" "}
                  </a>
                </li>

                <li>
                  <a
                    className="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Contact Us{" "}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-4">
              <div className="sm:flex sm:gap-4">
                {!user ? (
                  <>
                    <a
                      className="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                      href="/sign-in"
                    >
                      Login
                    </a>

                    <a
                      className="hidden rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75 sm:block"
                      href="/sign-in"
                    >
                      Register
                    </a>
                  </>
                ) : (
                  <Link href="/cart">
                    <div className="flex items-center gap-2">
                      <h2 className="flex items-center  gap-1 text-xl">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          className="w-6 h-6 text-gray-800 fill-current"
                        >
                          <path d="M6,16 C4.9,16 4,16.9 4,18 C4,19.1 4.9,20 6,20 C7.1,20 8,19.1 8,18 C8,16.9 7.1,16 6,16 Z M0,0 L0,2 L2,2 L5.6,9.6 L4.2,12 C4.1,12.3 4,12.7 4,13 C4,14.1 4.9,15 6,15 L18,15 L18,13 L6.4,13 C6.3,13 6.2,12.9 6.2,12.8 L6.2,12.7 L7.1,11 L14.5,11 C15.3,11 15.9,10.6 16.2,10 L19.8,3.5 C20,3.3 20,3.2 20,3 C20,2.4 19.6,2 19,2 L4.2,2 L3.3,0 L0,0 Z M16,16 C14.9,16 14,16.9 14,18 C14,19.1 14.9,20 16,20 C17.1,20 18,19.1 18,18 C18,16.9 17.1,16 16,16 Z" />
                        </svg>
                        ({numberOfProducts})
                      </h2>
                      <UserButton />
                    </div>
                  </Link>
                )}
              </div>

              <button className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden">
                <span className="sr-only">Toggle menu</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    )
  );
}

export default Header;
