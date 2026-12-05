import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";
import mapbg from "../../assets/images/Map.jpg";
import Image from "../../components/ui/Image";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
} from "react-accessible-accordion";

const data = [
  {
    id: 1,
    title: "Germany Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951, +432 533 12 523, info@domain.com, Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 2,
    title: "Slovakia Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951, +432 533 12 523, info@domain.com, Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 3,
    title: "Lithuania Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951, +432 533 12 523, info@domain.com, Mon - Fri: 9am - 6pm",
    ],
  },
];

const ContactIndex = () => {
  return (
    <section className="py-31">
      <Container>
        <BreadCrumb label="Contacts" rootUrl="/" rootLabel="Home" />
        <SectionHeading className="mt-31" text="Fill Up A Form" />
        <form className="max-w-[780px]">
          <div className="gap-6 grid grid-cols-1">
            <div className="flex flex-col">
              <label className="text-base font-bold">Name</label>
              <Input
                type="text"
                className="border-b border-line py-4 outline-0"
                placeholder="Enter your name"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold">Email</label>
              <Input
                type="email"
                className="border-b border-line py-4 outline-0"
                placeholder="Enter your email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold">Message</label>

              <textarea
                className="border-b border-line py-4 outline-0 min-h-25"
                placeholder="Your Message"
              ></textarea>
            </div>
          </div>
          <PrimaryButton
            type="submit"
            text="Post"
            className="mt-7.25"
          ></PrimaryButton>
        </form>
        <div className="h-[572px] w-full mt-35 relative">
          <Image
            src={mapbg}
            alt="mapbg"
            className="w-full h-full object-cover"
          />
          <div className="w-[450px] bg-white absolute top-1/2 -translate-y-1/2 left-20">
            <Accordion>
              {data.map((item) => (
                <AccordionItem key={item.id} className="px-5 py-7.5 border-b border-[#D8D8D8] last:border-b-0">
                  <AccordionItemHeading>
                    <AccordionItemButton className="text-base text-black1 font-bold">{item.title}</AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel>
                    <ul className="grid grid-cols-1 gap-y-2.5 mt-5">
                    {item?.list.map((listItem, listIndex)=>(
                      <li key={listIndex} className="text-base text-[#767676] font-normal">{listItem}</li>
                    ))}
                    </ul>
                  </AccordionItemPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactIndex;
