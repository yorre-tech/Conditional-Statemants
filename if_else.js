//prijs van de tickets van de efteling is 0 euro voor kinderen onder de 6 jaar
//voor kinderen ouder dan 6 en jonger dan 12 jaar is de prijs 15 euro
//voor kinderen ouder dan 12 jaar is de prijs 25 euro
//voor senioren ouder dan 65 jaar is de prijs 0 euro

let age = 4; // leeftijd van de bezoeker
let i =0;
if( age >= 6){
    if(age >= 12){
        if(age >= 65){
            i = 0;
        }
        else {
            i= i+25;
        }
    }
    else {
        i = i + 15;
    }

}
else{
    i = 0;
}
console.log ("\n"+"De prijs van het ticket is " + i + "euro"+ "\n");