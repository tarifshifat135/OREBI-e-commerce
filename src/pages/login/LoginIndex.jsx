import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Paragraph from "../../components/ui/Paragraph";
import Line from "../../components/common/Line";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const LoginIndex = () => {
  return (
    <section className="mt-[124px] pb-[140px]">
      <Container>
        <BreadCrumb label="Login" rootUrl="/" rootLabel="Home" />
        <Paragraph className='mt-[127px] max-w-[644px]' text="Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever since the." />
        <Line className="mt-[62px] mb-[57px]"/>

        <SectionHeading text="Returning Customer" />
        <form className="mt-8 grid max-w-[1100px] grid-cols-1 gap-8 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-bold text-black1">Email address</label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="someone@gmail.com"
              className="mt-2 w-full border-b border-linebg bg-transparent py-2 text-sm text-grey1 outline-none"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="password" className="text-sm font-bold text-black1">Password</label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full border-b border-linebg bg-transparent py-2 text-sm text-grey1 outline-none"
            />
          </div>
          <PrimaryButton text="Log In" className="w-[200px] justify-self-start" />
        </form>

        <Line className="mt-[62px] mb-[57px]" />
        <SectionHeading text="New Customer" />
        <Paragraph className='mt-5 max-w-[644px]' text="Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever since the." />
        <button className="mt-5 inline-block h-[52px] w-[200px] border border-black1 bg-black1 px-13 py-4 text-sm font-bold capitalize text-white transition-all duration-300 hover:bg-transparent hover:text-black1">
          Continue
        </button>
      </Container>
    </section>
  );
};

export default LoginIndex;
