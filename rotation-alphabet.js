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

    let phrase = document.querySelector("#phrase").value; //Je trouve le champ #phrase t je récupère le texte saisi
    console.log(phrase); // Je vérifie qu'il a bien été récupéré

    let rotation = document.querySelector("#rotation").valueAsNumber; //Je trouve le nombre saisi dans le champ #rotation
    console.log(rotation); // Je l'affiche pour vérifier

    let messageChiffre = "" // Chaine vide pour le message chiffré$
    let i = 0; // Je commence à la position 0

    while (i < phrase.length) { // Je répète tant qu'il y a des caractères...

        let courante = phrase.charAt(i); // Je lis le caractère à la position i 

        if (canshift(courante)) { // Je vérifie si le caractère peut shift
            messageChiffre = messageChiffre + rotate(courante, rotation); // OUI ? : j'ajoute le aractère décallé à la fin du message 
        }
        else { // NON ? 
            messageChiffre = messageChiffre + courante; // : j'ajoute le caractère d'origine (caractères spéciaux, espace, accents...)
        }

        i = i + 1 // Je passe à la position d'après
    }

    document.querySelector("#message-chiffre").value = messageChiffre // On affiche le message complet dans le champ de résultat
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

    let messageRecu = document.querySelector("#message-recu").value; // Je lis le texte entré dans le champ message reçu et je le garde dans la var messageRecu
    console.log(messageRecu); // Je l'affiche dans la console pour vérifier 

    let lectures = document.querySelector("#lectures"); // Je récupère la liste où les résultats vont apparaître.
    lectures.textContent = ""; // 1. Je vide la liste à chaque clic pour remplacer les anciens résultats.

    let rotation = 0; // Je commence à la rotation 0

    while (rotation < 26) { // Je répète tant que c'est < que 26

        let lecture = ""; // Je créé une chaine vide pour le texte de la rotation
        let i = 0; // je pars du premier car. du message reçu

        while (i < messageRecu.length) { // se répère tant qu'il y a des caractères à lire
            let courante = messageRecu.charAt(i); //  Je lis le caractère à la position i dans le message reçu 

            if (canshift(courante)) { // IF le caractère peut shift
                lecture = lecture + rotate(courante, rotation); // J'ajoute le caractère décalé à la fin de lecture
            }
            else { // Si non j'ajoute le caractère tel quel
                lecture = lecture + courante;
            }
            i = i + 1; // passe au caract. d'après
        }

        let ligne = document.createElement("li"); // Je crée une ligne pour le résultat de cette rotation.
        ligne.textContent = lecture; // Je mets le texte obtenu dans cette ligne.
        lectures.appendChild(ligne); // 1. J’ajoute la ligne à la liste affichée sur la page.

        rotation = rotation + 1; // Passe à la rotation d'après
    }
}
