import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Trophy,
  Sparkles,
  Users,
  Headphones
} from "lucide-react";

import babyshowerm from "../assets/babyshower/babyshowerm.jpeg";
import junglebdy from "../assets/bdy/junglebdy.jpeg";
import junglebdy2 from "../assets/bdy/junglebdy2.jpeg";
import birthday40 from "../assets/bdy/birthday40.jpeg";
import birthday402 from "../assets/bdy/2birthday40.jpeg";

const expertise = [
  {
    title:"Luxury Birthday Celebrations",
    category:"Birthday Experiences",
    image:birthday40,
    text:"Elegant themes, premium styling and unforgettable celebrations designed around your personality."
  },
  {
    title:"Jungle Theme Experiences",
    category:"Creative Concepts",
    image:junglebdy,
    text:"Immersive worlds created with imagination, custom decor and magical details."
  },
  {
    title:"Royal Birthday Concepts",
    category:"Luxury Events",
    image:birthday402,
    text:"Sophisticated celebrations combining luxury design, colors and flawless execution."
  },
  {
    title:"Elegant Baby Showers",
    category:"Private Celebrations",
    image:babyshowerm,
    text:"Beautiful moments crafted with warmth, elegance and thoughtful details."
  },
  {
    title:"Premium Event Decoration",
    category:"Signature Styling",
    image:junglebdy2,
    text:"Unique environments created through artistic decoration and luxury finishing."
  }
];

const ExpertiseShowcase =()=>{
const [active,setActive]=useState(0);

useEffect(()=>{
const timer=setInterval(()=>{
setActive(prev =>
prev===expertise.length-1 ? 0 : prev+1
);

},6000);

return()=>clearInterval(timer);
},[]);

const item=expertise[active];
return(
<section
className="
relative
h-screen
overflow-hidden
bg-black
"
>

<AnimatePresence mode="wait">
<motion.img
key={item.image}
src={item.image}

initial={{
opacity:0,
scale:1.08
}}

animate={{
opacity:1,
scale:1
}}

exit={{
opacity:0
}}

transition={{
duration:1.2
}}

className="
absolute
inset-0
h-full
w-full
object-cover
"

/>
</AnimatePresence>

<div
className="
absolute
inset-0
bg-gradient-to-r
from-black
via-black/60
to-black/20
"
/>

<div
className="
absolute
inset-0
bg-gradient-to-t
from-black
via-transparent
to-transparent
"
/>

<div
className="
relative
z-10
flex
h-full
items-center
px-8
lg:px-24
"
>

<div
className="
max-w-xl
"
>

<p
className="
text-yellow-500
uppercase
tracking-[0.5em]
text-xs
"
>
Our Expertise
</p>

<h2
className="
mt-8
font-serif
text-5xl
leading-tight
text-white
lg:text-7xl
"
>

Luxury
<span
className="
block
italic
text-yellow-500
"
>
Event Experiences
</span>
</h2>

<div className="mt-20">
<p
className="
text-yellow-500
text-xs
uppercase
tracking-[0.4em]
"
>
{item.category}
</p>

<h3
className="
mt-4
font-serif
text-3xl
text-white
lg:text-5xl
"
>
{item.title}
</h3>

<p
className="
mt-6
max-w-lg
text-lg
leading-relaxed
text-gray-300
"
>
{item.text}
</p>

</div>
<div
className="
mt-10
flex
gap-3
"
>

{
expertise.map((_,index)=>(

<button
key={index}
onClick={()=>setActive(index)}
className={`
h-1
transition-all
duration-500
${
active===index
?
"w-12 bg-yellow-500"
:
"w-5 bg-white/40"
}
`}

/>
))
}
</div>
</div>
</div>
</section>
);
};

const StatsSection=()=>{
const stats=[
["100+","Events Crafted",Trophy],
["50+","Creative Concepts",Sparkles],
["5+","Years Experience",Users],
["24/7","Support",Headphones]
];

return(
<section className="bg-black py-20">
<div className="
mx-auto
grid
max-w-7xl
grid-cols-2
gap-6
px-6
lg:grid-cols-4
">

{
stats.map(([number,text,Icon],i)=>(

<div
key={i}
className="
border
border-white/10
bg-white/[0.04]
p-8
text-center
"
>

<Icon
className="
mx-auto
mb-5
text-yellow-500
"
/>

<h3
className="
font-serif
text-4xl
text-white
"
>
{number}
</h3>

<p
className="
mt-3
text-xs
uppercase
tracking-widest
text-gray-500
"
>
{text}
</p>
</div>

))
}
</div>
</section>
)
};

const FAQSection=()=>{
const [open,setOpen]=useState(0);
const faq=[
[
"How early should we book?",
"Booking early allows us to create a completely customized experience."
],
[
"Do you manage complete events?",
"Yes. We handle planning, styling, coordination and execution."
],
[
"Can celebrations be customized?",
"Every event is designed according to your personal vision."
],
[
"Do you provide decor and entertainment?",
"Yes, complete luxury event solutions are available."
]
];

return(
<section className="bg-black py-24">
<div className="mx-auto max-w-4xl px-6">

<h2
className="
mb-12
text-center
font-serif
text-5xl
text-white
"
>

Frequently Asked

<span className="italic text-yellow-500">
 Questions
</span>
</h2>

{
faq.map((item,index)=>(
<div
key={index}
className="
mb-4
border
border-white/10
"
>

<button
onClick={()=>setOpen(open===index?-1:index)}
className="
flex
w-full
justify-between
p-6
text-white
"
>

{item[0]}
<ChevronDown
className={
open===index
?
"rotate-180 text-yellow-500"
:
""
}
/>

</button>
<AnimatePresence>

{
open===index &&

<motion.div
initial={{
height:0
}}

animate={{
height:"auto"
}}

exit={{
height:0
}}

className="
overflow-hidden
px-6
pb-6
text-gray-400
"
>

{item[1]}
</motion.div>
}
</AnimatePresence>
</div>
))
}

</div>
</section>
)
};

const EnhancedContent=()=>{
return(
<>
<ExpertiseShowcase/>
<StatsSection/>
<FAQSection/>
</>
)
};
export default EnhancedContent;