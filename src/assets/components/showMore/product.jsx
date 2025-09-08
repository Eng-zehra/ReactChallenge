import React, { useState } from 'react'
function product() {
  const [text,setText]=useState(true)
  const  handText=()=>{
      !text
  }
  return (
    <div>
      <div>
        Lorem ipsum dolor sit amet consectetur adipisicing elit
        .Laborum minima nesciunt eaque corporis sequi inventore
         nobis deleniti dicta nam ad libero est iure quis hic sunt
         magni officia maxime nostrum tempore sit molestiae.
    { 
      text?
        <p> Veritatis praesentium odio excepturi, ab alias fugit accusantium.
         Maiores magnam, voluptatem vel, tenetur soluta praesentium optio
         temporibus molestiae suscipit dicta recusandae. Vitae eveniet quod
         quisquam rerum dignissimos magni sunt. Dicta expedita molestias itaque
         obcaecati aperiam quos ea sapiente nulla, aliquid atque deserunt 
         voluptatem explicabo autem odit dolore ipsam voluptatum. Optio
         quaerat consequuntur iure illum consectetur magni vero
         reiciendis incidunt ex at voluptatibus placeat delectus corrupti officia nisi!
           Lorem ipsum dolor sit amet consectetur adipisicing elit
        .Laborum minima nesciunt eaque corporis sequi inventore
         nobis deleniti dicta nam ad libero est iure quis hic sunt
         magni officia maxime nostrum tempore sit molestiae.
         Veritatis praesentium odio excepturi, ab alias fugit accusantium.
         Maiores magnam, voluptatem vel, tenetur soluta praesentium optio
         temporibus molestiae suscipit dicta recusandae. Vitae eveniet quod
         quisquam rerum dignissimos magni sunt. Dicta expedita molestias itaque
         obcaecati aperiam quos ea sapiente nulla, aliquid atque deserunt 
         voluptatem explicabo autem odit dolore ipsam voluptatum. Optio
         quaerat consequuntur iure illum consectetur magni vero
         reiciendis incidunt ex at voluptatibus placeat delectus corrupti officia nisi!
           Lorem ipsum dolor sit amet consectetur adipisicing elit
  
         </p> :<p></p>}
      </div>
      <button onClick={handText} className=''>
       {
          text?'show less':'show More'
       }
      </button>
    </div>
  )
}

export default product
