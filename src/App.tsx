import { cn } from "@/lib/utils";
import type { Variants } from "motion/react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const navData = [
  { name: 'Home', path: '/home' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

function App() {
  const [open, setOpen] = useState<boolean>(false);
  const [whileChangingPage, setWhileChangingPage] = useState<boolean>(false);
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState<any>(navData[0]);
  const [hideScreen, setHideScreen] = useState(false);

  useEffect(() => {
    if (open) {
      setHideScreen(true);
    } else {
      setTimeout(() => {
        setHideScreen(false)
      }, 450);
    }
  }, [open])

  const navVariant: Variants = {
    open: {
      transition: {
        staggerChildren: 0.2
      }
    },
  }

  const navItemVariant: Variants = {
    open: {
      opacity: 1, y: 0,
      transition: {
        duration: 0.5, ease: 'easeInOut'
      }
    },
    closed: {
      opacity: 0, y: 10
    }
  }

  const changePage = (page: any) => {
    if (page.path != activePage.path) {
      setWhileChangingPage(true);
      setActivePage(page)
      setTimeout(() => {
        setOpen(false);
        navigate(page.path)
      }, 1500);
      setTimeout(() => {
        setWhileChangingPage(false);
      }, 3500);
    } else {
      setOpen(false);
    }
  }

  return (
    <>
      <section className="h-full w-full Kanit">
        <div className="fixed top-0 inset-x-0 z-10">
          <div className="max-w-7xl w-full mx-auto px-2 h-16 flex justify-between items-center text-white">
            <div className="uppercase font-bold text-xl">Trần Vĩnh Lợi</div>
            <div onClick={() => setOpen(!open)}
              className="flex size-10 p-2 flex-col justify-evenly *:w-full *:h-0.5 *:transition-all *:duration-500 *:bg-white/80 group *:group-hover:bg-white cursor-pointer">
              {/* <motion.span animate={open ? { rotate: 45, translateY: 6, transition: { delay: 0.2 } } : {}} />
              <motion.span animate={open ? { width: 0 } : {}} className="mx-auto" />
              <motion.span animate={open ? { rotate: -45, translateY: -6, transition: { delay: 0.2 } } : {}} */}
              <span className={open ? 'rotate-45 translate-y-1.5 delay-200' : ''} />
              <span className={cn('mx-auto max-w-full', { 'max-w-0': open })} />
              <span className={open ? '-rotate-45 -translate-y-1.5 delay-200' : ''} />
            </div>
          </div>
        </div>
        <div className=" w-full relative h-full perspective-distant  perspective-origin-left bg-neutral-700">
          <div className={cn('relative h-full transform-3d duration-500 bg-neutral-800 text-white grid place-items-center ease-in-out w-full ',
            {
              'rotate-y-[10deg] origin-left -left-[6%] md:left-0 translate-x-1/12 scale-50 translate-z-[310px] hover:translate-z-[350px] peer': open,
              '*:h-screen overflow-hidden': hideScreen
            }
          )}>
            <Outlet />
          </div>

          <div className={cn('absolute inset-0 z-[-1] transform-3d duration-500 bg-neutral-800/40 ease-in-out w-full ',
            { 'rotate-y-[10deg] origin-left -left-[7%] md:left-0 translate-x-1/12 scale-50 translate-z-[210px] peer-hover:ease-in peer-hover:translate-z-[250px]': open }
          )} />
          <div className={cn('absolute inset-0 z-[-2] transform-3d duration-500 bg-neutral-800/20 ease-in-out w-full ',
            { 'rotate-y-[10deg] origin-left -left-[8%] md:left-0 translate-x-1/12 scale-50 peer-hover:duration-700 translate-z-[110px] peer-hover:ease-in peer-hover:translate-z-[150px]': open }
          )} />
        </div>
        {
          open &&
          <div className="fixed right-0 top-0 w-1/3 h-screen z-[2] text-right md:text-left flex justify-center items-center">
            <motion.ul
              variants={navVariant}
              initial='closed'
              animate={open ? 'open' : 'closed'}
              className='flex flex-col gap-4'>
              {navData.map((page) =>
                <motion.li
                  key={page.path}
                  variants={navItemVariant}
                  onClick={() => changePage(page)}
                  className={cn('cursor-pointer text-white/70 hover:text-white pr-4 md:pr-0 transition-colors duration-150',
                    { 'text-white': page.path == activePage.path }
                  )}
                >
                  <span className='uppercase tracking-[1px]' >{page.name}</span>
                </motion.li>
              )}
            </motion.ul>
          </div>
        }

        {whileChangingPage &&
          <div className="fixed inset-0 z-50 bg-transparent">
            <div className="relative h-screen w-full flex">
              <motion.div
                animate={{
                  y: ['100%', 0, 0, 0, '-100%'],
                  transition: { duration: 3, delay: 0.5, ease: 'easeOut' }
                }}
                className="w-full bg-black h-screen absolute z-30 text-center"
              >
                <motion.div
                  animate={{
                    opacity: [0, 0.5, 1, 1, 0.2],
                    y: [-100, -100, 0, 0, 0, 0, 0, 200, 200],
                    transition: { duration: 3, delay: 0.5, ease: 'easeOut' }
                  }}
                  className="uppercase text-lg lg:text-4xl font-semibold h-screen leading-[100vh] text-white">Welcome to {activePage.name} page</motion.div>
              </motion.div>
            </div>
          </div>
        }
      </section>
    </>
  )
}

export default App
