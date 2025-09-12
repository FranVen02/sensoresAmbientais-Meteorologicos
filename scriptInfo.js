let header = document.getElementById('header')
let main = document.getElementById('main2')

let count = 0;
 
setTimeout(()=>{

    header.classList.toggle('animateHeaderIn')
    main.classList.toggle('animateInfoIn')
}, 2000)

let up = document.getElementById('nav1')
let down = document.getElementById('nav2')

up.addEventListener('click', () =>{
    
    if(count == 1){

        main.style.marginTop = '10vh'
        count -= 1
        console.log(count)
    }else if(count == 2){
        
        main.style.marginTop = '110vh'
    }
})


down.addEventListener('click', () =>{

    if(count == 0){
        
        main.style.marginTop = '-90vh'
        count += 1
        console.log(count)
    }else if(count == 1){

        main.style.marginTop = '-190vh'
        count += 1
        console.log(count)
    }
})