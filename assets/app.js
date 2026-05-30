const place = document.querySelector('#place')

function appendToDisplay(input) {
    place.value += input
}
function clearDisplay() {
    place.value = " " 
}
function deleteLast() {
    place.value = place.value.slice(0, -1)
}

function calculate() {

    try{
        place.value = eval(place.value)
    }catch(error){
        place.value = "Incorrectness"
    }
}