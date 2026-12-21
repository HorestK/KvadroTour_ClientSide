import Logo from "../ui/Logo.jsx";
import DefaultButton from "../ui/DefaultButton.jsx";
import {Menu} from 'lucide-react'
import Button from "../ui/Button.jsx";
import Container from "./Container.jsx";
import {Link} from "react-router-dom";

export default function Header(){
    return (
        <header className='py-3.5 border-b border-[#E5E7EB]'>
            <Container>
                <div className='w-full h-10 flex items-center justify-between'>
                    <Link to='/'
                          className='flex gap-2.5 items-center'>
                        <Logo/>
                        <span className='text-base font-bold'>КвадроТур</span>
                    </Link>
                    <div className='hidden lg:flex items-center gap-6'>
                        <button type='button'>
                            <span className='text-sm text-[#4B5563]'>Техника</span>
                        </button>
                        <button type='button'>
                            <span className='text-sm text-[#4B5563]'>Маршруты</span>
                        </button>
                        <button type='button'>
                            <span className='text-sm text-[#4B5563]'>Отзывы</span>
                        </button>
                        <button type='button'>
                            <span className='text-sm text-[#4B5563]'>Контакты</span>
                        </button>
                    </div>
                    <div className='flex gap-2.5'>
                        <DefaultButton>
                            <span className='text-sm font-bold'>Войти</span>
                        </DefaultButton>
                        <Button className='hidden md:block'>
                            <span className='text-sm text-white font-bold'>Личный кабинет</span>
                        </Button>
                        <button className='border border-[#D1D5DB] rounded-[10px] p-3 lg:hidden'>
                            <Menu className='size-4'/>
                        </button>
                    </div>
                </div>
            </Container>
        </header>
    )
}