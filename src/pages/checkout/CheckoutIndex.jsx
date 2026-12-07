import React, { useState } from 'react'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Line from '../../components/common/Line'
import SectionHeading from '../../components/common/SectionHeading'
import Input from '../../components/ui/Input'
import PrimaryButton from '../../components/ui/PrimaryButton'

const CheckoutField = ({ label, id, placeholder, type = 'text' }) => {
  return (
    <div className='flex flex-col'>
      {label && <label htmlFor={id} className='text-sm font-bold text-black1'>{label}</label>}
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className='mt-2 w-full border-b border-linebg bg-transparent py-2 text-sm text-grey1 outline-none'
      />
    </div>
  )
}

const CheckoutIndex = () => {
  const [showCoupon, setShowCoupon] = useState(false)

  return (
    <section className='mt-[124px] pb-[140px]'>
      <Container>
        <BreadCrumb label='Checkout' rootUrl='/' rootLabel='Home' />

        <p className='mt-[127px] text-sm text-grey1'>
          Have a coupon?{' '}
          <button type='button' onClick={() => setShowCoupon(!showCoupon)} className='text-black1 underline'>Click here to enter your code</button>
        </p>

        {showCoupon && (
          <div className='mt-5 flex max-w-[640px] gap-4'>
            <Input id='coupon-code' name='coupon-code' type='text' placeholder='Coupon code' className='w-full border-b border-linebg py-2 text-sm text-grey1 outline-none' />
            <PrimaryButton text='Apply coupon' className='whitespace-nowrap' />
          </div>
        )}

        <form className='mt-[120px] max-w-[1100px]' onSubmit={(e) => e.preventDefault()}>
          <SectionHeading text='Billing Details' />

          <div className='mt-8 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2'>
            <CheckoutField label='First Name *' id='first-name' placeholder='First Name' />
            <CheckoutField label='Last Name *' id='last-name' placeholder='Last Name' />
          </div>

          <div className='mt-6 grid grid-cols-1 gap-6'>
            <CheckoutField label='Company Name (optional)' id='company-name' placeholder='Company Name' />

            <div className='flex flex-col'>
              <label htmlFor='country' className='text-sm font-bold text-black1'>Country *</label>
              <select id='country' name='country' defaultValue='' className='mt-2 w-full border-b border-linebg bg-transparent py-2 text-sm text-grey1 outline-none'>
                <option value='' disabled>Select a country / region...</option>
                <option value='Bangladesh'>Bangladesh</option>
                <option value='United Kingdom'>United Kingdom</option>
                <option value='United States'>United States</option>
              </select>
            </div>

            <CheckoutField label='Street Address *' id='street-address' placeholder='House number and street name' />
            <CheckoutField label='' id='apartment' placeholder='Apartment, suite, unit etc. (optional)' />
            <CheckoutField label='Town / City *' id='city' placeholder='Town / City' />
            <CheckoutField label='County (optional)' id='county' placeholder='County' />
            <CheckoutField label='Post Code *' id='post-code' placeholder='Post Code' />
            <CheckoutField label='Phone *' id='phone' placeholder='Phone' type='tel' />
            <CheckoutField label='Email Address *' id='email-address' placeholder='Email Address' type='email' />
          </div>

          <div className='mt-16'>
            <SectionHeading text='Additional Information' />
            <label htmlFor='order-notes' className='mt-8 block text-sm font-bold text-black1'>Order Notes (optional)</label>
            <textarea
              id='order-notes'
              name='order-notes'
              placeholder='Notes about your order, e.g. special notes for delivery.'
              className='mt-2 min-h-20 w-full resize-y border-b border-linebg bg-transparent py-2 text-sm text-grey1 outline-none'
            />
          </div>

          <Line className='mt-12 mb-12' />
          <SectionHeading text='Your Order' />
        {/* -----------Table----------- */}
          <table className='mt-8 w-full max-w-[640px] border-collapse text-sm text-grey1'>
            <thead>
              <tr>
                <th className='border border-linebg px-4 py-3 text-left font-medium text-black1'>Product</th>
                <th className='border border-linebg px-4 py-3 text-left font-medium text-black1'>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className='border border-linebg px-4 py-3'>Product name × 1</td>
                <td className='border border-linebg px-4 py-3'>389.99 $</td>
              </tr>
              <tr>
                <th className='border border-linebg px-4 py-3 text-left font-medium text-black1'>Subtotal</th>
                <td className='border border-linebg px-4 py-3'>389.99 $</td>
              </tr>
              <tr>
                <th className='border border-linebg px-4 py-3 text-left font-medium text-black1'>Total</th>
                <td className='border border-linebg px-4 py-3'>389.99 $</td>
              </tr>
            </tbody>
          </table>
         {/* -----------Table----------- */}
          <div className='mt-8 max-w-[1100px] border border-linebg p-6'>
            <label className='flex items-center gap-2 text-sm text-black1'>
              <input type='radio' name='payment-method' defaultChecked />
              Bank
            </label>
            <p className='mt-4 bg-footerbg px-4 py-3 text-sm text-grey1'>
              Pay via Bank; you can pay with your credit card if you don't have a Bank account.
            </p>

            <label className='mt-5 flex items-center gap-2 text-sm text-black1'>
              <input type='radio' name='payment-method' />
              Bank 2
            </label>
            <p className='mt-4 text-sm leading-6 text-grey1'>
              Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our{' '}
              <span className='text-black1 underline'>privacy policy</span>.
            </p>

            <PrimaryButton
              text='Proceed to Bank'
              className='mt-5 inline-flex h-[52px] w-[240px] items-center justify-center whitespace-nowrap !bg-black1 !text-white hover:!bg-transparent hover:!text-black1'
            />
          </div>
        </form>
      </Container>
    </section>
  )
}

export default CheckoutIndex
