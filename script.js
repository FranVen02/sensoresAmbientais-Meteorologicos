let main = document.getElementById('main')
let startButton = document.getElementById('startButton')

let backCreditsButton = document.getElementById('backCreditsButton')
let creditsButton = document.getElementById('creditsButton')

function animateWindowIn(){

    setTimeout(()=>{

        main.classList.toggle('animateIn')
    }, 1000)
}animateWindowIn()

creditsButton.addEventListener('click', () =>{

    main.classList.toggle('animateCredits')
})

backCreditsButton.addEventListener('click', () =>{
    
    main.classList.toggle('animateCredits')
})

startButton.addEventListener('click', () =>{
    
    main.classList.toggle('animateOut')
    setTimeout(()=>{

        window.location.href = "info.html"
    }, 2000)
})




