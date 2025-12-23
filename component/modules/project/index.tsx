import React from 'react';
import * as motion from "motion/react-client"

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Project = () => {
    return (
        <>
        <h1 className='text-2xl font-bold text-center p-11'>My Project</h1>
        <section className='grid grid-cols-3 gap-8'>
        
        <div>
             <motion.div
            style={box}
            /**
             * Setting the initial keyframe to "null" will use
             * the current value to allow for interruptable keyframes.
             */
            
            whileHover={{
                scale: [null, 1.1, 1.2],
                transition: {
                    duration: 0.5,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeOut"],
                },
            }}
            transition={{
                duration: 0.3,
                ease: "easeOut",
            }}
        >
           <div className="card bg-base-100 w-96 shadow-sm gap-14 h-full">
  <figure className="relative w-full h-52">
    <Image src={'/nextMart.png'}  fill
        className="object-cover" alt='no image'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-4xl font-bold">Next Mart</h2>
    <p>A multi-vendor e-commerce platform where users create shops, list products, manage sales, and customers browse, purchase, and securely checkout online.</p>
    <div className="flex items-center  justify-around p-6">
      <Link href={"https://next-mart-frontend.vercel.app/"} ><Button className="bg-blue-300 cursor-pointer">live link</Button> </Link>
      <Link href={"https://github.com/md-tawhid-khan/level-2-next-mart-frontend"} > <Button className="bg-blue-300 cursor-pointer">frontend link</Button></Link>
      <Link href={"https://github.com/md-tawhid-khan/level-2-next-mart-server"}> <Button className="bg-blue-300 cursor-pointer">server link</Button></Link>
    </div>
  </div>
</div>
        </motion.div>
        </div>
        <div>
             <motion.div
            style={box}
            /**
             * Setting the initial keyframe to "null" will use
             * the current value to allow for interruptable keyframes.
             */
            
            whileHover={{
                scale: [null, 1.1, 1.2],
                transition: {
                    duration: 0.5,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeOut"],
                },
            }}
            transition={{
                duration: 0.3,
                ease: "easeOut",
            }}
        >
           <div className="card bg-base-100 w-96 shadow-sm gap-14 h-full">
  <figure className="relative w-full h-52">
    <Image src={'/foodsharing.png'}  alt='no image'  fill
        className="object-cover"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-4xl font-bold">Food Sharing</h2>
    <p>A multi-vendor e-commerce platform where users create shops, list products, manage sales, and customers browse, purchase, and securely checkout online.</p>
    <div className="flex items-center  justify-around p-6">
      <Link href={"https://food-sharing-6af92.web.app/"} ><Button className="bg-blue-300 cursor-pointer">live link</Button> </Link>
      <Link href={"https://github.com/md-tawhid-khan/foodsharing-client-site"} > <Button className="bg-blue-300 cursor-pointer">frontend link</Button></Link>
      <Link href={"https://github.com/md-tawhid-khan/foodsharing-server-site"}> <Button className="bg-blue-300 cursor-pointer">server link</Button></Link>
    </div>
  </div>
</div>
        </motion.div>
        </div>
        <div>
             <motion.div
            style={box}
            /**
             * Setting the initial keyframe to "null" will use
             * the current value to allow for interruptable keyframes.
             */
            
            whileHover={{
                scale: [null, 1.1, 1.2],
                transition: {
                    duration: 0.5,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeOut"],
                },
            }}
            transition={{
                duration: 0.3,
                ease: "easeOut",
            }}
        >
           <div className="card bg-base-100 w-96 shadow-sm gap-14 h-full">
  <figure className="relative w-full h-52">
    <Image src={'/university.jpg'}  alt='no image'  fill
        className="object-cover"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-4xl font-bold">PH_University</h2>
    <p>A multi-vendor e-commerce platform where users create shops, list products, manage sales, and customers browse, purchase, and securely checkout online.</p>
    <div className="flex items-center  justify-around p-6">
      {/* <Link href={"https://next-mart-frontend.vercel.app/"} ><Button className="bg-blue-300 cursor-pointer">live link</Button> </Link> */}
      <Link href={"https://github.com/md-tawhid-khan/ph-university-postman-repo"} > <Button className="bg-blue-300 cursor-pointer">postman link</Button></Link>
      <Link href={"https://github.com/md-tawhid-khan/level-2-ph-university-backend"}> <Button className="bg-blue-300 cursor-pointer">server link</Button></Link>
    </div>
  </div>
</div>
        </motion.div>
        </div>
        <div>
             <motion.div
            style={box}
            /**
             * Setting the initial keyframe to "null" will use
             * the current value to allow for interruptable keyframes.
             */
            
            whileHover={{
                scale: [null, 1.1, 1.2],
                transition: {
                    duration: 0.5,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeOut"],
                },
            }}
            transition={{
                duration: 0.3,
                ease: "easeOut",
            }}
        >
           <div className="card bg-base-100 w-96 shadow-sm gap-14 h-full">
  <figure className="relative w-full h-52">
    <Image src={'/healthcare.jpg'}  fill
        className="object-cover" alt='no image'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-4xl font-bold">PH_Health Care </h2>
    <p>A multi-vendor e-commerce platform where users create shops, list products, manage sales, and customers browse, purchase, and securely checkout online.</p>
    <div className="flex items-center  justify-around p-6">
      {/* <Link href={"https://next-mart-frontend.vercel.app/"} ><Button className="bg-blue-300 cursor-pointer">live link</Button> </Link> */}
      <Link href={"https://github.com/md-tawhid-khan/ph-health-postman-repo"} > <Button className="bg-blue-300 cursor-pointer">Postman link</Button></Link>
      <Link href={"https://github.com/md-tawhid-khan/ph_health_care_server"}> <Button className="bg-blue-300 cursor-pointer">server link</Button></Link>
    </div>
  </div>
</div>
        </motion.div>
        </div>
        </section>

        </>
        
    );
};

export default Project;

const box = {
    backgroundColor: "#F5F5F5",
    borderRadius: 5,
}