import Image from "next/image";
import { getAbout } from "@/app/lib/getAbout";

export default async function About() {
  const about = await getAbout();

  return (
    <main id="about" className="bg-white">
      <div className="MyContainer">
        <div className="grid grid-cols-1 px-0 gap-10 py-15 sm:grid-cols-1 sm:py-12 lg:grid-cols-2 lg:py-16 lg:px-10">
          <div className="flex justify-center">
            <Image
              src={about?.image}
              alt="AboutUs"
              width={750}
              height={0}
              className="w-[450px]"
            />
          </div>

          <div className="flex flex-col gap-6 max-lg:gap-4">
            <h3 className="font-bold text-base font-roboto text-red-800">
              {about?.tagline}
            </h3>
            <h1 className=" font-semibold text-4xl max-lg:text-3xl text-black">
              {about?.heading}
            </h1>
            <p className="leading-8 max-lg:leading-6 tracking-wide text-black">
              {about?.description}
            </p>
            <ul className="space-y-2 text-white">
              {about?.features?.map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-black">
                  <span className="text-red-700">✔</span>
                  {item}
                </li>
              ))}
            </ul>

            <div>
              <button className="px-8 py-3 text-white bg-red-700">
                {about?.btnText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
