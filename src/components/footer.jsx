import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";

import { getFooter } from "@/app/lib/getFooter";

import Image from "next/image";
export default async function Footer() {
  const footer = await getFooter();

  return (
    <main>
      <div
        className="bg-blend-multiply bg-cover bg-center h-full w-full py-12"
        style={{
          backgroundImage: `url(${footer?.bgImage || "/home/footer-bg.jpg"})`,
        }}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:place-items-start MyContainer lg:gap-6 lg:justify-center sm:grid-cols-3">
          <div className="flex flex-col gap-8">
            <Image src={footer?.logo} width={140} height={500} alt="logo" />
            <p className="text-white leading-7">{footer?.description}</p>
            <div className="flex items-center ">
              <div className="pr-3">
                <FaFacebookF color="white" fontSize={20} />
              </div>

              <div className="px-3">
                <FaLinkedinIn color="white" fontSize={20} />
              </div>

              <div className="px-3">
                <FaInstagram color="white" fontSize={20} />
              </div>

              <div className="px-3">
                <FaTwitter color="white" fontSize={20} />
              </div>
            </div>
          </div>

          <div className="">
            <div className="flex pb-4 items-center gap-2">
              <div className="w-2 h-2 bg-red-600"></div>
              <h2 className="text-white font-semibold text-xl">
                {footer?.featuresOneh}
              </h2>
            </div>
            <ul className="text-white flex flex-col gap-3">
              {footer?.featuresOne?.map((service, index) => (
                <li key={index} className="flex items-center gap-2">
                  <FaCheck className="text-white text-sm" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="">
            <div className="flex pb-4 items-center gap-2">
              <div className="w-2 h-2 bg-red-600"></div>
              <h2 className="text-white font-semibold text-xl">
                {footer?.featuresTwoh}
              </h2>
            </div>
            <ul className="text-white flex flex-col gap-3">
              {footer?.featuresTwo?.map((service, index) => (
                <li key={index} className="flex items-center gap-2">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end max-lg:justify-center w-full sm:hidden lg:block">
            <Image src={footer?.image} alt="Footer" width={200} height={200} />
          </div>
        </div>
      </div>

      <div className="bg-red-700 py-6">
        <div className="MyContainer flex max-lg:grid max-lg:grid-cols-1 justify-between text-white max-lg:gap-4">
          <div>
            <p className="text-center">{footer?.copyright}</p>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <div>
              <p>
                <a href="#about">{footer?.navOne}</a>
              </p>
            </div>
            <div className="h-4 w-px bg-white"></div>
            <div>
              <a href="#services">{footer?.navTwo}</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
