import Image from "next/image";
import { getServices } from "@/app/lib/getServices";
import Testimonial from "@/components/testimonial";

/* Optional: import icons if you store icon names in DB */
import {
  FaBriefcase,
  FaPhone,
  FaShieldAlt,
  FaRecycle,
  FaCrosshairs,
} from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { GiAutoRepair } from "react-icons/gi";
import { SiAdguard } from "react-icons/si";

/* Map icon names from DB to actual icon components */
const iconMap = {
  FaBriefcase,
  IoMdContact,
  FaPhone,
  FaShieldAlt,
  FaRecycle,
  FaCrosshairs,
  GiAutoRepair,
  SiAdguard,
};

export default async function Services() {
  // Fetch services from API
  const servicesData = await getServices();
  const services = servicesData?.services || [];

  // Dynamically build ChooseUs cards from DB arrays
  const cards =
    servicesData?.s2iconName?.map((iconName, idx) => ({
      icon: iconMap[iconName] || FaBriefcase, // fallback icon
      title: servicesData.s2title?.[idx] || "",
      descp: servicesData.s2features?.[idx] || "",
    })) || [];

  return (
    <main id="services" className="relative max-lg:pt-4">
      <div className="absolute w-full h-full top-0 bg-white -z-20"></div>

      {/* Services Header */}
      <div className="MyContainer m-12 bg-white">
        <h3 className="font-bold text-base font-roboto text-red-800">
          {servicesData?.tagline}
        </h3>
        <h1 className="my-4 font-semibold text-4xl text-black">
          {servicesData?.heading}
        </h1>
      </div>

      {/* Services Cards Section */}
      <div className="relative">
        <div className="absolute -z-10 mt-20 w-full">
          <Image
            src="/home/services-bg.jpg"
            alt="ServicesBg"
            width={1400}
            height={0}
            className="w-full h-[3600px] sm:h-[2200] lg:[1400]"
          />
        </div>

        <div className="MyContainer z-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-10 mt-10 gap-6">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col justify-between bg-white">
              <div>
                <Image
                  src={service.imageSrc}
                  alt={service.heading}
                  width={600}
                  height={300}
                />
                <div className="p-6">
                  <h1 className="my-1 font-semibold text-2xl text-black">
                    {service.heading}
                  </h1>
                  <p className="leading-8 tracking-wide text-black">
                    {service.description}
                  </p>
                  <ul className="mt-3 ml-7 leading-6 list-disc tracking-wide text-black">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex px-6 pb-6">
                <button className="px-8 py-3 text-white bg-red-700">
                  Call Now +971557474109
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Text */}
        <div className="MyContainer">
          <div className="flex flex-col lg:flex-row justify-between items-center sm:items-center lg:items-start my-20 gap-6 max-lg:my-14">
            <h1 className="font-semibold text-3xl sm:text-4xl lg:text-6xl text-white text-center sm:text-start lg:text-start">
              {servicesData?.promoText}
            </h1>
            <button className="px-8 py-3 text-white bg-red-700 whitespace-nowrap">
              {servicesData?.btnText}
            </button>
          </div>
        </div>
      </div>

      {/* Choose Us Section */}
      <div className="bg-red-700 py-16 max-lg:pb-15">
        {/* ChooseUs Heading */}
        <div className="MyContainer">
          <div className="justify-items-center text-white max-w-3xl mx-auto mb-15">
            <h1 className="font-semibold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              {servicesData?.s2heading}
            </h1>
            {servicesData?.s2description?.map((line, idx) => (
              <p key={idx} className="text-center">
                {line}
              </p>
            ))}
          </div>

          {/* ChooseUs Cards */}
          <div className="pt-8 max-lg:pt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full m-auto">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className={`bg-white h-[370] rounded-xs ${
                    index % 2 === 1 && "lg:mt-10"
                  }`}
                >
                  <div className="items-center px-4 h-full py-8 flex flex-col gap-7 bg-white">
                    <div className="bg-red-700 p-5 rounded-lg">
                      <Icon color="white" fontSize={50} />
                    </div>
                    <h3 className="text-[18px] font-semibold text-black">
                      {card.title}
                    </h3>
                    <p className="text-center leading-[25px] text-black">
                      {card.descp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Testimonial />
    </main>
  );
}
