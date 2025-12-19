import Image from "next/image";
import Header from "@/components/header";
import About from "@/components/about";
import Services from "@/components/services";
import ContactUs from "@/components/contactus";
import Footer from "@/components/footer";

import { getHero } from "./lib/getHero";

export default async function Home() {
  const hero = await getHero();
  return (
    <main id="home">
      <Header />
      <div
        className="bg-black/70 bg-blend-multiply bg-cover h-full w-full"
        style={{
          backgroundImage: `url(${hero?.bgImage || "/home/hero.jpg"})`,
        }}
      >
        <div className="MyContainer">
          <div className="grid grid-cols-1 pb-10 pt-25 gap-10 lg:grid-cols-2 sm:py-20">
            {/* LEFT CONTENT */}
            <div className="pt-10 max-lg:text-center flex flex-col gap-4 lg:gap-10">
              <p className="font-bold text-base font-roboto text-white">
                {hero?.tagline}
              </p>

              {/* TITLE */}
              <h1 className="font-bold text-7xl max-lg:text-4xl font-montserrat text-white">
                {hero?.heading}
              </h1>

              {/* SUBTITLE */}
              <h2 className="font-medium text-4xl max-lg:text-3xl text-white">
                {hero?.subheading}
              </h2>

              <div>
                <button className="px-10 py-3 text-white border border-t-2 border-b-0 border-l-0 border-r-0 border-white bg-red-700">
                  {hero?.btnText}
                </button>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="px-10 sm:p-0 grid sm:place-items-center">
              <Image
                src={hero?.image}
                width={650}
                height={0}
                alt="Car Mechanic"
                className="max-lg:w-[400px]"
              />
            </div>
          </div>
        </div>
      </div>

      <About />
      <Services />
      <ContactUs />
      <Footer />
    </main>
  );
}
