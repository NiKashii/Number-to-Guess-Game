let numbertoguess = Math.round(Math.random() * 100);
let tries = 0;

function guessthenumber() {

    tries = tries + 1;
    displaytries.innerHTML = 'Appempts: ' + tries;

    

    if (numbertoguess == mynumber.value) {
headline.innerHTML = 'You Won'
    }


    if (numbertoguess < mynumber.value) {
        headline.innerHTML = 'To Big'
            }


            if (numbertoguess > mynumber.value) {
                headline.innerHTML = 'Too Low'
                    }
}