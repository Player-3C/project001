"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { getNavigation } from "@/app/lib/getNavigation";

export default function Navv() {
  const [open, setOpen] = useState(false);
  const [navigation, setNavigation] = useState(null);

  useEffect(() => {
    async function fetchNav() {
      try {
        const data = await getNavigation();
        setNavigation(data);
      } catch (err) {
        console.error("Nav fetch failed", err);

        // fallback
        setNavigation({
          logoImage: "/home/logo.png",
          menuItems: ["Home", "About", "Services", "Contact Us"],
          btnText: "+971557474109",
        });
      }
    }
    fetchNav();
  }, []);

  if (!navigation) return null;

  // convert label -> #id
  const makeLink = (label) => `#${label.toLowerCase().replace(/\s+/g, "")}`;

  return (
    <div className="w-full absolute -bottom-12 max-lg:-bottom-20">
          <main>
            <div className="MyContainer">
              <div className="bg-white border px-3 py-1.5 flex justify-between items-center">
                {/* Logo */}
                <Image
                  src={navigation.logoImage}
                  width={160}
                  height={80}
                  alt="logo"
                />
    
                {/* Desktop Menu */}
                <ul className="hidden md:flex text-black max-lg:text-[12px]">
                  {navigation.menuItems.map((item, index) => (
                    <li
                      key={`desk-${item}-${index}`}
                      className="px-4 font-bold"
                    >
                      <a href={makeLink(item)}>{item}</a>
                    </li>
                  ))}
                </ul>
    
                {/* Button */}
                <button className="hidden md:block px-8 py-3 text-white bg-red-700 h-12">
                  {navigation.btnText}
                </button>
    
                {/* Mobile Hamburger */}
                <div
                  className="md:hidden text-black text-3xl"
                  onClick={() => setOpen(!open)}
                >
                  <GiHamburgerMenu />
                </div>
              </div>
            </div>
    
            {/* Mobile Menu */}
            {open && (
              <ul className="md:hidden bg-white border mt-2 p-4 text-black space-y-4">
                {navigation.menuItems.map((item, index) => (
                  <li key={`mob-${item}-${index}`}>
                    <a
                      href={makeLink(item)}
                      onClick={() => setOpen(false)}
                    >
                      {item}
                    </a>
                  </li>
                ))}
    
                <button className="w-full px-8 py-3 text-white bg-red-700 mt-3">
                  {navigation.btnText}
                </button>
              </ul>
            )}
          </main>
        </div>
  );
}
