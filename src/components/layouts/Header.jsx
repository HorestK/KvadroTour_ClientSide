import Logo from "../ui/Logo.jsx";
import DefaultButton from "../ui/DefaultButton.jsx";
import {Menu} from 'lucide-react'

export default function Header(){
    return (
        <header className='w-full py-3.5 px-4 border-b border-[#E5E7EB]'>
            <div className='w-full h-10 flex items-center justify-between'>
                <div className='flex gap-2.5 items-center'>
                    <Logo/>
                    <span className='text-base font-bold'>КвадроТур</span>
                </div>
                <div className='flex gap-2.5'>
                    <DefaultButton>
                        <span className='text-sm font-bold'>Войти</span>
                    </DefaultButton>
                    <button className='border border-[#D1D5DB] rounded-[10px] p-3'>
                        <Menu className='size-4'/>
                    </button>
                </div>
            </div>
        </header>
    )
}