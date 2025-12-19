import { CiLocationOn } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import Navv from "@/components/navigation";

import { getHeader } from "../app/lib/getHeader";

export default async function Header() {

    const header = await getHeader();


  return (
    <main className="relative bg-black/90">
      <div className="text-white pt-4 pb-12 MyContainer hidden lg:block">
        {/* GRID CONTAINER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Location */}
          <div className="flex items-center">
            <div className="pr-3">
              <CiLocationOn color="red" fontSize={30} />
            </div>
            <div>
              <h3 className="font-semibold tracking-wider">Office Location</h3>
              <p>{header?.location}</p>
            </div>
          </div>

          {/* Mail */}
          <div className="flex items-center">
            <div className="pr-3">
              <CiMail color="red" fontSize={30} />
            </div>
            <div>
              <h3 className="font-semibold tracking-wider">Mail Us</h3>
              <p>{header?.email}</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-start sm:justify-start lg:justify-center gap-x-4">
            <FaFacebookF fontSize={17} />
            <FaLinkedinIn fontSize={17} />
            <FaInstagram fontSize={17} />
            <FaTwitter fontSize={17} />
          </div>

          {/* Button */}
          <div className="flex lg:justify-end">
            <button className="px-8 py-3 w-full sm:w-auto bg-red-700">
              {header?.btnText}
            </button>
          </div>
        </div>
      </div>

      <Navv />
    </main>
  );
}
