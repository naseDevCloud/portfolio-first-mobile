



document.addEventListener('DOMContentLoaded', ()=>{

    /* Cierre automatico de menu movil */
    const itemNav = document.querySelectorAll('.link');
    const checkboxMenu = document.querySelector('.open__menu')

    itemNav.forEach(link=>{
        link.addEventListener("click",(e)=>{
            checkboxMenu.checked=false;
        })
    })



    /*Apertura a foto modal*/
    const dialogo = document.querySelector('.image__zoom');
    const mainImage = document.querySelector(".home__presentation-img");
    
    mainImage.addEventListener('click',()=>{
        
        dialogo.showModal();


    })

    /*cierre foto modal*/
    dialogo.addEventListener('click',(e)=>{
        if(e.target===dialogo){
            dialogo.close()
        } 
    })
    



    /*Texto main inicial*/ 
    const nombre = document.querySelector(".main__nombre"),
    textNombre = "Nestor Abisai Salazar Escalona";


    const efectoText=(elemento, texto,i=0)=>{
        elemento.textContent +=texto[i];
        if (i === texto.length-1){return};
        setTimeout(()=>efectoText(elemento, texto, i+1),200)


       
    };
    
    efectoText(nombre, textNombre)


    /*Visual de portafolio PC (CARPETA EMERGENTE)*/
    const checkboxPortf = document.querySelector('.open__portfolio'),
          abrirPortf = document.querySelector('.event__portfolio')
          cierrePortf = document.querySelector('.cerrar__content-pc');



    
    abrirPortf.addEventListener('click', ()=>{
        checkboxPortf.click();
    })

    cierrePortf.addEventListener('click',()=>{
        
        checkboxPortf.checked=false;

         
        
    })
    
    



   
    
    /*Transition de Skill set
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
    */



});
