import React from 'react'

export default function Footer() {

     const currentYear = new Date().getFullYear();

  return (
    <div className="py-4">
        <p className='text-center text-xs text-neutral-500 dark:text-neutral-400'>
            © {currentYear} TLDRify. Built to simplify text.
        </p>
    </div>
  )
}
