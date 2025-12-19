import { getContact } from "@/app/lib/getContact";

export default async function ContactUs() {
    const contact = await getContact();
  return (
    <main id="contactus">
      <div className="bg-red-700">
        <div className="MyContainer">
            <div className="flex justify-between items-center max-lg:flex-col py-18 max-lg:py-12">
              <div className="grid gap-3">
                <h1 className="font-semibold text-6xl text-white max-lg:text-center max-lg:text-4xl">
                {contact?.heading}
              </h1>
              <p className="font-medium text-2xl text-white max-lg:text-center max-lg:text-[20px]">{contact?.subheading}</p>
              </div>
              <button className="px-8 py-2 font-medium text-red-700 bg-white h-[50px] max-lg:mt-5">
                {contact?.btnText}
              </button>
            </div>
          </div>
      </div>
    </main>
  );
}
