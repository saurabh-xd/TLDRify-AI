import React from 'react'

export default function Footer() {

     const currentYear = new Date().getFullYear();

  return (
    <div>
        <p className='text-center text-xs mt-14 py-4 text-neutral-500 dark:text-neutral-400'>
            © {currentYear} TLDRify. Built to simplify text.
        </p>

        
    </div>
  )
}
