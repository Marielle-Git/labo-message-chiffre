let btn_chiffrer, btn_dechiffrer;

let phrase = 'radar';
let alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

btn_chiffrer = document.querySelector('#chiffrer');
btn_dechiffrer = document.querySelector('#dechiffrer');

btn_chiffrer.onclick = chiffrer;
btn_dechiffrer.onclick = dechiffrer;



function canshift(character) {

    if (alphabet.indexOf(character) >= 0) {
        return true;
    }
    return false;
}


function chiffrer() {
    console.log("chiffrer")
}


function shiftOne(letter) {
    let position = alphabet.indexOf(letter);
    return alphabet.charAt(position + 1)
}



function rotateOne(letter) {
    if (letter === "z") {
        return "a";
    }

    if (letter === "Z") {
        return "A";
    }

    return shiftOne(letter);

}

function rotate(letter, rot) { // rot = nombre de rotation demandées

    let i = 0; // i = 0 car pas de déplacement, "lettre de départ"

    while (i < rot) { // je reste dans la boucle TANT qu'il y a des rotations à faire
        letter = rotateOne(letter);
        i = i + 1; // Mon compteur fait +1 et je continue avec la lettre d'après si je n'ai pas fini mes rotations.
    }
    return letter;
}














function dechiffrer() {
    console.log("dechiffrer");
}
