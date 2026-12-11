import Logo from "../ui/Logo.jsx";
import DefaultButton from "../ui/DefaultButton.jsx";
import {Menu} from 'lucide-react'
import Button from "../ui/Button.jsx";
import Container from "./Container.jsx";

export default function Header(){
    return (
        <header className='py-3.5 border-b border-[#E5E7EB]'>
            <Container>
                <div className='w-full h-10 flex items-center justify-between'>
                    <div className='flex gap-2.5 items-center'>
                        <Logo/>
                        <span className='text-base font-bold'>КвадроТур</span>
                    </div>
                    <div className='flex gap-2.5'>
                        <DefaultButton>
                            <span className='text-sm font-bold'>Войти</span>
                        </DefaultButton>
                        <Button className='hidden md:block'>
                            <span className='text-sm text-white font-bold'>Личный кабинет</span>
                        </Button>
                        <button className='border border-[#D1D5DB] rounded-[10px] p-3'>
                            <Menu className='size-4'/>
                        </button>
                    </div>
                </div>
            </Container>
        </header>
    )
}