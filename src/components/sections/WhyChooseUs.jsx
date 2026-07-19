import React from "react";
import {
  Sparkles,
  CalendarCheck,
  ShieldCheck,
  HeartHandshake
} from "lucide-react";
import { motion } from "framer-motion";


const process = [

{
number:"01",
title:"Discover",
text:
"We understand your vision, your expectations, and the emotion you want your celebration to create.",
icon:Sparkles
},

{
number:"02",
title:"Design",
text:
"Our creative team transforms ideas into elegant concepts, themes, and unforgettable experiences.",
icon:CalendarCheck
},

{
number:"03",
title:"Create",
text:
"Every element is carefully curated — from decor and styling to entertainment and atmosphere.",
icon:HeartHandshake
},

{
number:"04",
title:"Execute",
text:
"With complete coordination and precision, we bring your celebration to life effortlessly.",
icon:ShieldCheck
}

];



const WhyChooseUs =()=>{


return(

<section
id="why"
className="
relative
bg-black
py-32
overflow-hidden
"
>


<div
className="
absolute
right-0
top-1/3
w-[600px]
h-[600px]
rounded-full
bg-yellow-500/10
blur-[180px]
"
/>



<div
className="
relative
max-w-screen-2xl
mx-auto
px-6
lg:px-20
"
>


<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.8
}}

>


<p
className="
text-yellow-500
uppercase
tracking-[0.5em]
text-xs
"
>
The Silver Shades Experience
</p>



<h2
className="
mt-8
text-white
font-serif
text-5xl
lg:text-7xl
leading-tight
max-w-5xl
"
>

From Vision

<span
className="
block
italic
text-transparent
bg-gradient-to-r
from-yellow-200
via-yellow-500
to-yellow-200
bg-clip-text
"
>
To Celebration
</span>

</h2>



<p
className="
mt-8
max-w-3xl
text-gray-400
text-lg
leading-relaxed
"
>
Every celebration begins with an idea. We combine creativity,
planning, and flawless execution to transform your vision into
a memorable experience.
</p>



<div
className="
relative
mt-20
grid
md:grid-cols-2
xl:grid-cols-4
gap-8
"
>


<div
className="
hidden
xl:block
absolute
top-16
left-10
right-10
h-px
bg-gradient-to-r
from-yellow-500/20
via-yellow-500
to-yellow-500/20
"
/>



{
process.map((item,index)=>{

const Icon=item.icon;


return(

<motion.div

key={index}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*0.15
}}

className="
relative
z-10
"
>


<div
className="
w-20
h-20
rounded-full
border
border-yellow-500/30
bg-black
flex
items-center
justify-center
mb-8
group
"
>

<Icon
size={30}
className="
text-yellow-500
"
/>


</div>



<p
className="
text-yellow-500
text-xs
tracking-[0.4em]
"
>
{item.number}
</p>



<h3
className="
mt-4
font-serif
text-3xl
text-white
"
>
{item.title}
</h3>



<p
className="
mt-4
text-gray-400
leading-relaxed
"
>
{item.text}
</p>


</motion.div>

)

})

}


</div>



<div
className="
mt-24
border-y
border-white/10
py-10
text-center
"
>

<p
className="
font-serif
italic
text-2xl
lg:text-4xl
text-white/90
"
>
"Every detail is intentional.
Every celebration tells a story."
</p>


</div>


</motion.div>


</div>


</section>

)

};


export default WhyChooseUs;