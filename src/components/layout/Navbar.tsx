
import React from 'react'
import { ThemeTogglerButton } from '../animate-ui/components/buttons/theme-toggler'
import { Button } from '../ui/button'

export default function Navbar() {
  return (
    <div className='w-full py-4 px-4 flex items-center justify-between'>

<div>
    <h2 className=''>TLDRify AI</h2>
</div>

<div className='flex items-center gap-5'>

<ThemeTogglerButton 
className='rounded-full'
variant={'ghost'}
direction='ttb'
modes={['light', 'dark']}
/>

<Button 

>Sign in</Button>

</div>


    </div>
  )
}
