import { motion, useScroll, useTransform } from "motion/react"
import { useRef, type ReactNode } from "react"

const PageWallpaper = ({ children }: { children: ReactNode }) =>
    <div className="max-w-5xl text-center flex justify-center items-center flex-col min-h-screen">
        <div className="text-4xl font-bold uppercase mb-5">{children}</div>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos commodi mollitia ducimus nisi atque repellendus dolores at in, autem harum repellat esse necessitatibus consectetur? Cumque, dolorum reprehenderit nemo voluptatibus repellendus asperiores aut tempora corrupti? Adipisci sed non beatae pariatur atque placeat sunt sapiente, voluptatibus laudantium ullam et iure facere porro?</p>
    </div>

const ServicesPage = () => <PageWallpaper>Services Page</PageWallpaper>
const PortfolioPage = () => <PageWallpaper>Portfolio Page</PageWallpaper>
const TestimonialsPage = () => <PageWallpaper>Testimonials Page</PageWallpaper>
const AboutPage = () => <PageWallpaper>About Page</PageWallpaper>
const ContactPage = () => <PageWallpaper>Contact Page</PageWallpaper>

const HomeSection1 = () => {

    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
    });

    const scale1 = useTransform(scrollYProgress, [0, 1], [1, 0.8])
    const scale2 = useTransform(scrollYProgress, [0, 1], [0.6, 1])
    const skewX = useTransform(scrollYProgress, [0, 1], [-20, 0])
    const rotate = useTransform(scrollYProgress, [0, 1], [20, 0])

    return (
        <section ref={ref} className="h-[200vh] relative  *:h-screen">
            <motion.div
                style={{ scale: scale1 }}
                className="w-full sticky top-0 z-0 flex items-center justify-center">
                <div className="max-w-7xl text-center">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas consequuntur quos velit veritatis esse, distinctio quisquam error tempora, quidem est a ratione libero nam saepe, eos asperiores neque itaque laboriosam nulla laudantium expedita tempore porro animi. Reprehenderit non, magnam tenetur amet minima animi recusandae at dolorem? In earum perferendis repudiandae itaque voluptatibus, eaque praesentium voluptates non. Maiores facere labore quibusdam, tenetur libero delectus. Aliquid, atque eveniet cumque repellendus molestias enim quaerat beatae doloremque voluptatibus ab. Deleniti iusto sed illum sequi, amet magni explicabo at est, reprehenderit quod eius ipsum quis. Consequatur vero quaerat enim possimus modi architecto ad, recusandae sequi.
                </div>
            </motion.div>
            <div className="overflow-hidden relative w-full h-screen">
                <motion.div style={{ skewX, rotate, scale: scale2 }} className="w-full h-screen bg-neutral-700 relative">

                </motion.div>
            </div>
        </section>
    )
}

const HomeSection2 = () => {

    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
    });

    const y = useTransform(scrollYProgress, [0.5, 1], [0, 50])
    const scale = useTransform(scrollYProgress, [0, 1], [0, 1])
    const rotateX = useTransform(scrollYProgress, [0.6, 1], [100, 0])
    const translateZ = useTransform(scrollYProgress, [0.6, 1], [-500, 0])

    return (
        <section ref={ref} className="h-[200vh] relative *:h-screen perspective-distant">
            <div
                className="w-full sticky top-0 z-0 flex items-center justify-center bg-neutral-700">
                <motion.div style={{ y }} className="max-w-7xl text-center">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas consequuntur quos velit veritatis esse, distinctio quisquam error tempora, quidem est a ratione libero nam saepe, eos asperiores neque itaque laboriosam nulla laudantium expedita tempore porro animi. Reprehenderit non, magnam tenetur amet minima animi recusandae at dolorem? In earum perferendis repudiandae itaque voluptatibus, eaque praesentium voluptates non. Maiores facere labore quibusdam, tenetur libero delectus. Aliquid, atque eveniet cumque repellendus molestias enim quaerat beatae doloremque voluptatibus ab. Deleniti iusto sed illum sequi, amet magni explicabo at est, reprehenderit quod eius ipsum quis. Consequatur vero quaerat enim possimus modi architecto ad, recusandae sequi.
                </motion.div>
            </div>
            <motion.div style={{ rotateX, scale, translateZ }} className="w-full origin-center relative z-10 bg-neutral-800">

            </motion.div>
        </section>
    )
}

const HomeSection3 = () => {

    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
    });

    const rotateYLeft = useTransform(scrollYProgress, [0.2, 0.7], [0, 90])
    const rotateYRigt = useTransform(scrollYProgress, [0.2, 0.7], [0, -90])
    const scale = useTransform(scrollYProgress, [0, 0.7], [0.6, 1])

    return (
        <section ref={ref} className="h-[200vh] relative  *:h-screen">
            <motion.div
                className="w-full sticky z-10 top-0 flex flex-row perspective-distant bg-neutral-700">
                <motion.div style={{ rotateY: rotateYLeft }} className="w-1/2 h-screen bg-neutral-800 origin-left"></motion.div>
                <motion.div style={{ rotateY: rotateYRigt }} className="w-1/2 h-screen bg-neutral-800 origin-right"></motion.div>
            </motion.div>
            <motion.div style={{ scale }} className="w-full sticky top-0 z-0 bg-neutral-700">

            </motion.div>
        </section>
    )
}

// const HomeSection3Customed = () => {

//     const ref = useRef(null);
//     const { scrollYProgress } = useScroll({
//         target: ref,
//     });

//     const rotateYLeft = useTransform(scrollYProgress, [0.1, 0.3], [0, 90])
//     const rotateYRigt = useTransform(scrollYProgress, [0.1, 0.3], [0, -90])

//     return (
//         <section ref={ref} className="h-[250vh] relative  *:h-screen">
//             <motion.div
//                 className="w-full sticky z-10 top-0 flex flex-row perspective-distant bg-white *:w-1/2 *:border *:border-rose-300  *:bg-rose-50 *:shadow-md *:shadow-rose-300">
//                 <motion.div style={{ rotateY: rotateYLeft }} className="origin-left flex justify-center items-center">

//                     <div className="w-md">
//                         <div className="h-[40vh] mx-10 rounded-t-full bg-green-400 p-0.5 relative">
//                             <div className="h-[40vh] rounded-t-full bg-rose-300 p-2">
//                                 <div className="h-full rounded-t-full bg-white relative *:bg-rose-300">
//                                     <div className="absolute h-full w-1.5 -translate-x-1/2 left-1/2 "></div>
//                                     <div className="absolute h-1.5 w-full translate-y-5 top-1/2 "></div>
//                                 </div>
//                             </div>
//                             {/* <div className="absolute -top-1/6 w-[400px] h-7 bg-green-200 -translate-x-1/2 left-1/2">
//                                 <div className="relative inset-0">
//                                     <div className="absolute -left-10 top-[9px] skew-x-[45deg] h-7 w-16 bg-green-200 -rotate-45"></div>
//                                     <div className="absolute -right-10 top-[9px] skew-x-[-45deg] h-7 w-16 bg-green-200 rotate-45"></div>
//                                 </div>
//                             </div> */}
//                         </div>
//                         <div className="h-10 w-full bg-green-200"></div>
//                     </div>

//                 </motion.div>
//                 <motion.div style={{ rotateY: rotateYRigt }} className="origin-right"></motion.div>
//             </motion.div>

//         </section>
//     )
// }

const HomePage = () => {

    return (
        <section className="bg-neutral-800 w-full min-h-screen">
            <HomeSection1 />
            <HomeSection2 />
            <HomeSection3 />
            {/* <HomeSection3Customed />
            <div className="h-screen w-full bg-neutral-800"></div> */}
        </section>
    )
}

export {
    AboutPage,
    ContactPage, HomePage, PortfolioPage, ServicesPage, TestimonialsPage
}

