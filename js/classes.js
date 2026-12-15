console.log("script loaded")

const cardElements = document.querySelectorAll('.cards');
const favouriteElement = document.querySelectorAll('.favourite-icon')
const filterButtons = document.querySelectorAll('.filter-btn')
const filterFavoritesCard = document.querySelector('.filter-btn[data-filter="Favorites"]')
const removeHeartFromCard = document.querySelector('.filter-btn[data-filter="Clear-Favorites"]')
const showAllCards = document.querySelector('.filter-btn[data-filter="Show-All"]')

function showAllCard(){
    showAllCards.addEventListener("click",function(){
        for(let i = 0; i < cardElements.length; i++){
            cardElements[i].style.display = "block"
        }
    });
}

function clearFavorites(){
    removeHeartFromCard.addEventListener("click",function(){
        for(let i = 0; i < cardElements.length; i++){
            let card = cardElements[i].querySelector(".favourite-icon")
            if(card.classList.contains("fa-solid")){
                card.classList.remove("fa-solid")
                card.classList.add("fa-regular")
            }
        }
    });
}

function filterCards(){
    for(let i = 0; i < filterButtons.length; i++){
        let btn = filterButtons[i].getAttribute("data-filter");

        if((btn === "Strength" || btn === "Cardio" || btn === "HIIT" || btn === "Flexibility" || btn === "Dance")){
            filterButtons[i].addEventListener('click',function(){

                for(let i = 0; i < cardElements.length; i++){
                    let cata = cardElements[i].getAttribute("data-category");

                    if(cata === btn || btn === null){
                        cardElements[i].style.display = "block";
                    }else{
                        cardElements[i].style.display = "none";
                    }
                }
            });
        }
    }
}

function favoriteCard(){
    for(let i = 0; i < favouriteElement.length; i++){
        favouriteElement[i].addEventListener('click',function(){
            favouriteElement[i].classList.toggle("fa-solid")
            favouriteElement[i].classList.toggle("fa-regular")
        });
    }
}

function filterFavorites(){
    filterFavoritesCard.addEventListener('click',function(){
        for(let i = 0; i < cardElements.length; i++){
            let fav = cardElements[i].querySelector(".favourite-icon")
            if(fav.classList.contains("fa-solid")){
                cardElements[i].style.display = "block"
            }else{
                cardElements[i].style.display = "none"
            }
        }
    });
}

function attachHoverEffectToCards(){
    for(let i = 0; i < cardElements.length; i++){
        cardElements[i].addEventListener("mouseenter",function(){
            cardElements[i].classList.add("card-hover")
        });
        cardElements[i].addEventListener("mouseleave",function(){
            cardElements[i].classList.remove("card-hover")
        })
    }
}

if(cardElements.length > 0){
    attachHoverEffectToCards();
    favoriteCard();
    filterCards();
    filterFavorites();
    clearFavorites();
    showAllCard();
}