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

    let phrase = document.querySelector("#phrase").value;
    console.log(phrase);

    let rotation = document.querySelector("#rotation").valueAsNumber;
    console.log(rotation);

    let messageChiffre = ""
    let i = 0;

    while (i < phrase.length) {

        let courante = phrase.charAt(i);

        if (canshift(courante)) {
            messageChiffre = messageChiffre + rotate(courante, rotation);
        }
        else {
            messageChiffre = messageChiffre + courante;
        }

        i = i + 1
    }

    document.querySelector("#message-chiffre").value = messageChiffre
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



function rotate(letter, rot) {

    let i = 0;

    while (i < rot) {
        letter = rotateOne(letter);
        i = i + 1;
    }
    return letter;
}



function dechiffrer() {

    let messageRecu = document.querySelector("#message-recu").value;
    console.log(messageRecu);

    let lectures = document.querySelector("#lectures");
    lectures.textContent = "";

    let rotation = 0;

    while (rotation < 26) {

        let lecture = "";
        let i = 0;

        while (i < messageRecu.length) {
            let courante = messageRecu.charAt(i);

            if (canshift(courante)) {
                lecture = lecture + rotate(courante, rotation);
            }
            else {
                lecture = lecture + courante;
            }
            i = i + 1;
        }

        let ligne = document.createElement("li");
        ligne.textContent = lecture;
        lectures.appendChild(ligne);

        rotation = rotation + 1;
    }
}