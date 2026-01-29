
"use client"
import { ThemeTogglerButton } from '../animate-ui/components/buttons/theme-toggler'
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const router = useRouter();
  return (
    <div className='w-full py-4 px-4 flex items-center justify-between'>

<div onClick={()=>router.push("/")} className='cursor-pointer'>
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
onClick={() =>router.push("/sign-up")}
>Sign up</Button>

</div>


    </div>
  )
}
