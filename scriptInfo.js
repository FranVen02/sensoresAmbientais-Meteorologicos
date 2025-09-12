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
        
        main.style.marginTop = '-90vh'
        count -= 1
        console.log(count)
    }else if(count == 3){

        main.style.marginTop = '-180vh'
        count -= 1
        console.log(count)
    }else if(count == 4){

        main.style.marginTop = '-290vh'
        count -= 1
        console.log(count)
    }else if(count == 5){

        main.style.marginTop = '-390vh'
        count -= 1
        console.log(count)
    }else if(count == 6){

        main.style.marginTop = '-480vh'
        count -= 1
        console.log(count)
    }else if(count == 7){

        main.style.marginTop = '-605vh'
        count -= 1
        console.log(count)
    }else if(count == 8){

        main.style.marginTop = '-705vh'
        count -= 1
        console.log(count)
    }else if(count == 9){

        main.style.marginTop = '-805vh'
        count -= 1
        console.log(count)
    }else if(count == 10){

        main.style.marginTop = '-915vh'
        count -= 1
        console.log(count)
    }
})


down.addEventListener('click', () =>{

    if(count == 0){
        
        main.style.marginTop = '-90vh'
        count += 1
        console.log(count)
    }else if(count == 1){

        main.style.marginTop = '-180vh'
        count += 1
        console.log(count)
    }else if(count == 2){

        main.style.marginTop = '-290vh'
        count += 1
        console.log(count)
    }else if(count == 3){

        main.style.marginTop = '-390vh'
        count += 1
        console.log(count)
    }else if(count == 4){

        main.style.marginTop = '-490vh'
        count += 1
        console.log(count)
    }else if(count == 5){

        main.style.marginTop = '-605vh'
        count += 1
        console.log(count)
    }else if(count == 6){

        main.style.marginTop = '-705vh'
        count += 1
        console.log(count)
    }else if(count == 7){

        main.style.marginTop = '-805vh'
        count += 1
        console.log(count)
    }else if(count == 8){

        main.style.marginTop = '-915vh'
        count += 1
        console.log(count)
    }else if(count == 9){

        main.style.marginTop = '-1015vh'
        count += 1
        console.log(count)
    }
})

let lastButton = document.getElementById('lastButton')
lastButton.addEventListener('click', () =>{

    main.style.marginTop = '-1100vh'
    header.classList.toggle('animateHeaderIn')

    setTimeout(()=>{

        window.location.href = 'index.html'
    }, 1500)
})