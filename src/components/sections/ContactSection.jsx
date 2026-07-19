import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send
} from "lucide-react";

const ContactSection = () => {
const details=[

{
icon:MapPin,
title:"Studio Location",
text:"Delhi, India"
},

{
icon:Clock,
title:"Consultation Hours",
text:"10:00 AM - 8:00 PM"
},

{
icon:Phone,
title:"Call Us",
text:"+91 XXXXX XXXXX"
},

{
icon:Mail,
title:"Email",
text:"hello@silvershades.com"
}

];

return(
<section
id="contact"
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
left-0
top-1/3
w-[600px]
h-[600px]
bg-yellow-500/10
blur-[180px]
rounded-full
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

<div
className="
grid
lg:grid-cols-2
gap-20
items-start
"
>

{/* LEFT INFORMATION */}
<div>
<p
className="
text-yellow-500
uppercase
tracking-[0.5em]
text-xs
"
>
Private Consultation
</p>

<h2
className="
mt-8
font-serif
text-white
text-5xl
lg:text-7xl
leading-tight
"
>

Let's Create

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
Your Perfect Event
</span>
</h2>

<p
className="
mt-8
text-gray-400
text-lg
leading-relaxed
max-w-xl
"
>
Share your vision with us and our team will help transform
your celebration into a beautifully planned experience.
</p>

<div
className="
mt-12
space-y-8
"
>

{
details.map((item,index)=>{
const Icon=item.icon;
return(

<div
key={index}
className="
flex
items-center
gap-6
"
>

<div
className="
w-14
h-14
rounded-full
border
border-yellow-500/30
flex
items-center
justify-center
text-yellow-500
"
>

<Icon size={22}/>
</div>
<div>
<h3
className="
text-white
font-serif
text-xl
"
>
{item.title}
</h3>

<p
className="
text-gray-500
mt-1
"
>
{item.text}
</p>

</div>
</div>
)

})
}
</div>
</div>

{/* FORM */}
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

className="
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
p-8
lg:p-12
"
>

<h3
className="
text-white
font-serif
text-3xl
mb-8
"
>

Plan Your Celebration

</h3>

<form
className="
space-y-5
"
>

<input
placeholder="Full Name"
className="premium-input"
/>

<input
placeholder="Phone Number"
className="premium-input"
/>

<select
className="premium-input text-gray-400"
>

<option>
Event Type
</option>

<option>
Birthday Celebration
</option>

<option>
Baby Shower
</option>

<option>
Wedding
</option>

<option>
Corporate Event
</option>

<option>
Private Party
</option>

</select>

<div
className="
grid
grid-cols-2
gap-4
"
>

<input
type="date"
className="premium-input text-gray-400"
/>

<select
className="premium-input text-gray-400"
>

<option>
Budget
</option>

<option>
₹50,000+
</option>

<option>
₹1,00,000+
</option>

<option>
₹5,00,000+
</option>

</select>
</div>

<textarea
rows="5"
placeholder="Tell us about your event..."
className="
premium-input
resize-none
"
/>

<button
className="
w-full
py-5
bg-gradient-to-r
from-yellow-400
to-yellow-600
text-black
uppercase
tracking-[0.25em]
font-semibold
flex
justify-center
items-center
gap-3
hover:scale-[1.02]
transition
"
>

Send Inquiry

<Send size={18}/>
</button>
</form>
</motion.div>
</div>
</div>
</section>
)
}

export default ContactSection;