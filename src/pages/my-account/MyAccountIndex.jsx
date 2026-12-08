import React from 'react'
import { useOutletContext } from 'react-router'
import Paragraph from '../../components/ui/Paragraph'

const MyAccountIndex = () => {
  const { onLogoutClick } = useOutletContext()

  return (
    <div className='text-grey1'>
      <p className='text-base'>
        Hello admin (not admin?{' '}
        <button type='button' onClick={onLogoutClick} className='text-black1 hover:underline'>Log out</button>)
      </p>
      <Paragraph
        className='mt-3 max-w-[900px]'
        text='From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.'
      />
    </div>
  )
}

export default MyAccountIndex
