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


function chiffrer() { //Je définis une fonction appelée chiffrer.
    let i = 0; // Je commence à la position 0

    let copie = "" // Je commence avec une copie vide

    while (i < phrase.length) { // Je répète les instructions tant qu’il reste un caractère à examiner.

        let courante = phrase.charAt(i) // Je récupère le caractère de la phrase situé à l’indice i.
        copie = courante + copie; // J'ajoute la lettre que je viens de lire AU DEBUT de la copie
        let position = alphabet.indexOf(courante) // Je cherche sa position dans l’alphabet et j’obtiens -1 s’il est absent.

        if (canshift(courante)) { //Si canshift renvoie true, j’entre dans le bloc qui calcule le caractère suivant.

            let suivante; // Je crée une variable pour y stocker le caractère suivant.
            suivante = alphabet.charAt(1 + position) // Je prends le caractère situé une position plus loin dans l’alphabet.

            //console.log(courante, 'Can shift', suivante); // J’affiche le caractère d’origine, le message « Can shift » et le caractère suivant.
        }
        else { // Si canshift renvoie false, j’entre dans ce bloc.
            // console.log(courante, 'Cannot shift');
        }

        i = i + 1; // J’avance d’un indice pour examiner le caractère suivant de la phrase.
    }
    console.log(phrase);
    console.log(copie); // affiche le mot entier après copie
    console.log(isPalindrome(phrase));
}

function isPalindrome(mot) { // Elle copie le mot à l'envers PUIS compare les deux versions
    let i = 0; // Position 0 pour commencer
    let copie = ""; // Copie vide car début

    while (i < mot.length) { // Je répète tant qu'il y a des lettres à lire

        let courante = mot.charAt(i); // Je lis les lettres à la position i
        copie = courante + copie; // Je l'ajoute au début de la copie
        i = i + 1; // Je passe à la lettre d'après
    }
    return mot === copie; // Je compare le mot la copie, renvoie true ou false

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
    console.log("je déchiffre");
}
