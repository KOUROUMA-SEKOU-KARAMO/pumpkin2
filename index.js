import { catsData } from "./catasData.js";

const listEmotionsEl=document.querySelector('.list-emotion-search')
const listEmotionsItemEls=[]
const listEmotionsElContainer=document.querySelector('.list-emotion ')
const formEmotion=document.querySelector('#form-emotion')
let emotionClicked=false
 let emtionsSelectedArray=''
let list =''
let listImgContainer =''
let listEmotionsSelectedEl='' 

formEmotion.addEventListener('submit',function(e){
     e.preventDefault()
     const emotion= new FormData(formEmotion).get('emotion').toString().toLocaleLowerCase()
      const emotionsSearched=catsData.filter(function(cats){

            return cats.emotionTags.includes(emotion)
                  
       })

             if(emotionsSearched.length>=1){

                                                             
                 for(const emotion of emotionsSearched){
                          listEmotionsSelectedEl+=`
                                        <li class="card-img-container"><img src="./images/${emotion.image}" alt=""> </li>
                                     `
                                   
                                   }
                                   
                                   listEmotionsElContainer.innerHTML=listEmotionsSelectedEl
                                   listEmotionsSelectedEl=''
                                
                                
                    }
                
              formEmotion.reset()      

       

})
         
listEmotionsEl.addEventListener('click', getEmotionsSelected)
 
 function getEmotionsSelected(e){
                         
                if(e.target.id){
                 
                     for(const item of document.querySelectorAll('.item')){
                          item.classList.remove('emotionSelected')
                     }
                   e.target.classList.add('emotionSelected')
                   const emotionsSelected=catsData.filter(function(cats){

                     return cats.emotionTags.includes(e.target.dataset.emotion)
                  
                  })

                    if(emotionsSelected.length>=1){

                                                             
                                 for(const emotion of emotionsSelected){
                                    listEmotionsSelectedEl+=`
                                        <li class="card-img-container"><img src="./images/${emotion.image}" alt=""> </li>
                                     `
                                   
                                   }
                                   
                                   listEmotionsElContainer.innerHTML=listEmotionsSelectedEl
                                   listEmotionsSelectedEl=''
                              
                                   
                                
                                }
                }
                
                if(e.target.id==='all-emotions'){
                  
                  listEmotionsElContainer.innerHTML=listImgContainer
                }

               
                     
    }
 
   
function getEmotionsArray(emotions){
     const emotionsArray=[]
     for(const cats of emotions){
          for(const emotion of cats.emotionTags){
            if(!emotionsArray.includes(emotion))
              emotionsArray.push(emotion)
          }
     }
     
     return emotionsArray
     
}

function getImgsArray(imgs){
      const imgArray=[]
      for(const img of imgs){ 
          if(!imgArray.includes(img)){
             imgArray.push(img)
          }
      }

      return imgArray
       
  }


function renderEmotions(cats){
      const emotions=getEmotionsArray(cats)
      const imgs=getImgsArray(cats)
     
       for(const emotion of emotions){
          list+=`
            <li class="item" id='${emotion}' data-emotion='${emotion}'>${emotion}</li>
          `
       }

       list+=`
            <li class="item emotionSelected" id='all-emotions' data-emotion='all-emotion'>All emotions  </li>
          `

       for(const img of imgs){ 
                  listImgContainer+=`
               <li class="card-img-container"><img src="./images/${img.image}" alt=""> </li>
               `
              

          }

        listEmotionsElContainer.innerHTML=listImgContainer
        listEmotionsEl.innerHTML=list 
       
         for(const li of document.querySelectorAll('.list-emotion-search li')){
             listEmotionsItemEls.push(li)
         }
                   
}





renderEmotions(catsData) 
