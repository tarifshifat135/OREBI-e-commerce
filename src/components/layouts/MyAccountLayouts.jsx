import React, { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import Container from '../common/Container'
import BreadCrumb from '../common/BreadCrumb'

const accountLinks = [
  { label: 'Dashboard', url: '/my-account' },
  { label: 'Others', url: '/my-account/others' },
  { label: 'Downloads', url: '/my-account/downloads' },
  { label: 'Addresses', url: '/my-account/addresses' },
  { label: 'Account details', url: '/my-account/account-details' },
  { label: 'Logout' },
]

const MyAccountLayouts = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [showLogout, setShowLogout] = useState(false)

  const confirmLogout = () => {
    setShowLogout(false)
    navigate('/login')
  }

  return (
    <section className='min-h-0 pt-24 pb-31 md:min-h-[850px] md:pt-24'>
      <Container className='px-4 sm:px-6 lg:px-8'>
        <BreadCrumb label="My Account" rootUrl="/" rootLabel="Home" />

        <div className='mt-16 grid grid-cols-1 gap-10 md:mt-28 md:grid-cols-[232px_minmax(0,1fr)] md:gap-10'>
          <nav aria-label='My account'>
            <ul>
              {accountLinks.map(({ label, url }) => {
                const active = pathname === url
                return (
                  <li key={label} className='border-b border-[#F0F0F0]'>
                    {label === 'Logout' ? (
                      <button
                        type='button'
                        onClick={() => setShowLogout(true)}
                        className='block w-full py-3 text-left text-sm font-normal text-grey1 hover:text-black1'
                      >
                        {label}
                      </button>
                    ) : (
                      <Link
                        to={url}
                        aria-current={active ? 'page' : undefined}
                        className={`block py-3 text-sm ${active ? 'font-bold text-black1' : 'font-normal text-grey1 hover:text-black1'}`}
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className='min-w-0'>
            <Outlet context={{ onLogoutClick: () => setShowLogout(true) }} />
          </div>
        </div>
      </Container>

      {showLogout && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4' onClick={() => setShowLogout(false)}>
          <div
            role='dialog'
            aria-modal='true'
            aria-labelledby='logout-title'
            aria-describedby='logout-description'
            className='w-full max-w-[410px] bg-white p-7 sm:p-8'
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id='logout-title' className='text-xl font-bold text-black1'>Confirm Logout</h2>
            <p id='logout-description' className='mt-4 text-sm text-grey1'>Are you sure you want to log out of your account?</p>
            <div className='mt-6 border-t border-linebg pt-5'>
              <div className='flex justify-end gap-4'>
                <button
                  type='button'
                  onClick={() => setShowLogout(false)}
                  className='h-12 border border-linebg px-6 text-sm font-bold text-black1 hover:border-black1'
                >
                  Cancel
                </button>
                <button
                  type='button'
                  onClick={confirmLogout}
                  className='h-12 min-w-[145px] border border-black1 px-6 text-sm font-bold text-black1 hover:bg-black1 hover:text-white'
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default MyAccountLayouts
