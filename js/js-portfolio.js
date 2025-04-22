

document.addEventListener('DOMContentLoaded', ()=>{

    /*Texto main inicial*/ 
    const nombre = document.querySelector(".main__nombre"),
    textNombre = "Nestor Abisai Salazar Escalona";


    const efectoText=(elemento, texto,i=0)=>{
        elemento.textContent +=texto[i];
        if (i === texto.length-1){return};
        setTimeout(()=>efectoText(elemento, texto, i+1),200)

        
       
    };
    
    efectoText(nombre, textNombre)

})


window.addEventListener("load",(e)=>{

    
    
    
        /*Transition de Skill set*/
        const iconSkill= document.querySelectorAll('.icon__skill-set')
        const positionIcon = document.querySelectorAll('.skill-set__cell')
        const  details = document.querySelectorAll('.ul__learnings not__show')
        positionIcon.forEach((element)=>{
            
            element.addEventListener("mouseover",(e)=>{
                element.style.justifyContent ="left";
                e.target.classList.add('show')
                console.log(e)
                
                
               
                
            });
            element.addEventListener("mouseout",()=>{
                element.style.justifyContent ="center";
                
            });
    
        }
        )

    
    });
