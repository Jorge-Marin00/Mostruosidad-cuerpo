function openOverlay(name) {
    console.log(`overlay--${name}`);
    document.querySelector(`.overlay--${name}`).style.display = "grid"
}

function closeOverlay(name) {
    const overlay = document.querySelector(`.overlay--${name}`);
    if (overlay) {
        overlay.style.animation = "fadeOut .5s forwards "
        setTimeout(() => {
            overlay.style.display = "none"
            overlay.style.animation = ""
        }, 500)
    }
}

const cards = document.querySelectorAll(".flip-card");

const rotateCard = (evt) => {
    evt.target.querySelector(".flip-card-inner").style.transform = "rotateY(180deg) scale(1.05)";
    evt.target.removeEventListener("mouseenter", rotateCard)
}

cards.forEach(card => {
    card.addEventListener("mouseenter", rotateCard)
});

const quotes = [
    // Poe – El cuerpo como peste, sangre y muerte colectiva
    { quote: "La sangre era encarnación y su sello: el rojo y el horror de la sangre.", author: "Edgar Alan Poe" },
    { quote: "Comenzaba con agudos dolores, un vértigo repentino, y luego los poros sangraban y sobrevenía la muerte.", author: "Edgar Alan Poe" },
    { quote: "Las manchas escarlata en el cuerpo y la cara de la víctima eran el bando de la peste.", author: "Edgar Alan Poe" },
    { quote: "La invasión, progreso y fin de la enfermedad se cumplían en media hora.", author: "Edgar Alan Poe" },
    { quote: "Daba una coloración tan extraña a los rostros de quienes penetraban en ella, que pocos eran lo bastante audaces para poner allí los pies.", author: "Edgar Alan Poe" },
    { quote: "Era posible observar que los más atolondrados palidecían y los de más edad y reflexión se pasaban la mano por la frente.", author: "Edgar Alan Poe" },
    { quote: "Sus ojos se mostraban especialmente sensibles a los colores y sus efectos.", author: "Edgar Alan Poe" },
    { quote: "Aquellos sueños se contorsionaban en todas partes.", author: "Edgar Alan Poe" },
    { quote: "Afiebradamente latía el corazón de la vida.", author: "Edgar Alan Poe" },
    { quote: "Su figura, alta y flaca, estaba envuelta de la cabeza a los pies en una mortaja.", author: "Edgar Alan Poe" },
    { quote: "La máscara que ocultaba el rostro se parecía de tal manera al semblante de un cadáver ya rígido.", author: "Edgar Alan Poe" },
    { quote: "Su mortaja estaba salpicada de sangre, y su amplia frente, así como el rostro, aparecían manchados por el horror escarlata.", author: "Edgar Alan Poe" },
    { quote: "Convulsionóse en el primer momento con un estremecimiento de terror o de disgusto.", author: "Edgar Alan Poe" },
    { quote: "Puñal en mano, acercóse impetuosamente.", author: "Edgar Alan Poe" },
    { quote: "El príncipe Próspero se desplomaba muerto.", author: "Edgar Alan Poe" },
    { quote: "Cayeron los convidados en las salas de orgía manchadas de sangre.", author: "Edgar Alan Poe" },
    { quote: "Cada uno murió en la desesperada actitud de su caída.", author: "Edgar Alan Poe" },

    // Lovecraft – El cuerpo degradado, espejo, monstruo
    { quote: "Infeliz es aquel a quien sus recuerdos infantiles sólo traen miedo y tristeza.", author: "H. P. Lovecraft" },
    { quote: "Me siento extrañamente satisfecho y me aferro con desesperación a esos recuerdos marchitos.", author: "H. P. Lovecraft" },
    { quote: "Las piedras de los agrietados corredores estaban siempre odiosamente húmedas y por doquier se percibía un olor maldito, como de pilas de cadáveres de generaciones muertas.", author: "H. P. Lovecraft" },
    { quote: "Seres vivos debieron haber atendido a mis necesidades; sin embargo, no puedo rememorar a persona alguna excepto yo mismo.", author: "H. P. Lovecraft" },
    { quote: "Mi primera representación mental de una persona viva fue la de algo semejante a mí, pero retorcido, marchito y deteriorado como el castillo.", author: "H. P. Lovecraft" },
    { quote: "Para mí no tenían nada de grotescos los huesos y los esqueletos esparcidos por las criptas de piedra.", author: "H. P. Lovecraft" },
    { quote: "Mi aspecto era asimismo una cuestión ajena a mi mente, ya que no había espejos en el castillo.", author: "H. P. Lovecraft" },
    { quote: "Tiritando de frío me preguntaba por qué no llegaba a la claridad.", author: "H. P. Lovecraft" },
    { quote: "Sentí que la cabeza tocaba algo sólido.", author: "H. P. Lovecraft" },
    { quote: "Empujando la losa o puerta con la cabeza.", author: "H. P. Lovecraft" },
    { quote: "Mientras yacía exhausto sobre el piso de piedra.", author: "H. P. Lovecraft" },
    { quote: "Mis manos tropezaron inesperadamente con el marco de una puerta.", author: "H. P. Lovecraft" },
    { quote: "Medio inconsciente, abrí la verja y avancé bamboleándome.", author: "H. P. Lovecraft" },
    { quote: "Salté por la ventana y me introduje en la habitación.", author: "H. P. Lovecraft" },
    { quote: "Se produjo un inesperado y súbito pavor, de horrible intensidad, que distorsionaba los rostros.", author: "H. P. Lovecraft" },
    { quote: "Muchos se taparon los ojos con las manos y corrían a ciegas.", author: "H. P. Lovecraft" },
    { quote: "Comencé a temblar pensando qué podía ser aquello que me acechaba.", author: "H. P. Lovecraft" },
    { quote: "Con el primero y último sonido que jamás emití —un aullido horrendo—.", author: "H. P. Lovecraft" },
    { quote: "Era una fantasmagórica sombra de podredumbre, decrepitud y desolación.", author: "H. P. Lovecraft" },
    { quote: "Pude ver en sus rasgos carcomidos, con huesos que se entreveían, una repulsiva reminiscencia de formas humanas.", author: "H. P. Lovecraft" },
    { quote: "Estaba casi paralizado.", author: "H. P. Lovecraft" },
    { quote: "Mis ojos, embrujados por aquellos asqueantes ojos vítreos, se negaban a cerrarse.", author: "H. P. Lovecraft" },
    { quote: "Traté de levantar la mano y disipar la visión, pero el brazo no respondió.", author: "H. P. Lovecraft" },
    { quote: "La inmunda respiración tenía casi la impresión de oír.", author: "H. P. Lovecraft" },
    { quote: "Mis dedos tocaron la extremidad putrefacta que el monstruo extendía.", author: "H. P. Lovecraft" },
    { quote: "Apartaba de los suyos mis dedos manchados.", author: "H. P. Lovecraft" },
    { quote: "Extendí mis dedos y toqué la fría e inexorable superficie del pulido espejo.", author: "H. P. Lovecraft" },

    // Mariana Enriquez – El cuerpo quemado, femenino y político
    { quote: "Tenía la cara y los brazos completamente desfigurados por una quemadura extensa, completa y profunda.", author: "Mariana Enríquez" },
    { quote: "Ella explicaba cuánto tiempo le había costado recuperarse, los meses de infecciones, hospital y dolor, con su boca sin labios y una nariz pésimamente reconstruida.", author: "Mariana Enríquez" },
    { quote: "Le quedaba un solo ojo, el otro era un hueco de piel.", author: "Mariana Enríquez" },
    { quote: "La cara toda, la cabeza, el cuello, una máscara marrón recorrida por telarañas.", author: "Mariana Enríquez" },
    { quote: "En la nuca conservaba un mechón de pelo largo, la única parte de la cabeza que el fuego no había alcanzado.", author: "Mariana Enríquez" },
    { quote: "Tampoco había alcanzado las manos, que eran morenas y siempre estaban un poco sucias.", author: "Mariana Enríquez" },
    { quote: "Algunos apartaban la cara con disgusto.", author: "Mariana Enríquez" },
    { quote: "El asco les erizaba la piel de los brazos.", author: "Mariana Enríquez" },
    { quote: "Acariciaba con los dedos mugrientos los pelitos asustados.", author: "Mariana Enríquez" },
    { quote: "Sonreía con su boca que era un tajo.", author: "Mariana Enríquez" },
    { quote: "Que su cuerpo fuera sensual resultaba inexplicablemente ofensivo.", author: "Mariana Enríquez" },
    { quote: "Nunca volvería a su cara normal, lo sabía.", author: "Mariana Enríquez" },
    { quote: "Nadie le daba trabajo con la cara así.", author: "Mariana Enríquez" },
    { quote: "Mientras dormía, le echó alcohol en la cara y le acercó el encendedor.", author: "Mariana Enríquez" },
    { quote: "Tenía el setenta por ciento del cuerpo quemado.", author: "Mariana Enríquez" },
    { quote: "Había vaciado una botella de alcohol sobre el cuerpo desnudo.", author: "Mariana Enríquez" },
    { quote: "La dejó arder unos minutos y la cubrió con la colcha.", author: "Mariana Enríquez" },
    { quote: "Cuando de verdad las mujeres empezaron a quemarse.", author: "Mariana Enríquez" },
    { quote: "Las mujeres empezaron a quemarse por su propia voluntad.", author: "Mariana Enríquez" },
    { quote: "Vamos a mostrar nuestras cicatrices.", author: "Mariana Enríquez" },
    { quote: "La mujer elegida caminó hacia el fuego.", author: "Mariana Enríquez" },
    { quote: "Entró en el fuego como en una pileta de natación.", author: "Mariana Enríquez" },
    { quote: "Ardió apenas veinte segundos.", author: "Mariana Enríquez" },
    { quote: "Con los dedos, a veces sin algunas falanges, sosteniendo la taza.", author: "Mariana Enríquez" },
    { quote: "Las horribles caras iluminadas por el sol de la tarde.", author: "Mariana Enríquez" },
    { quote: "El olor a la gasa furacinada, la que se usa para las quemaduras.", author: "Mariana Enríquez" },
    { quote: "El olor de la carne humana quemada.", author: "Mariana Enríquez" },
    { quote: "La boca de reptil.", author: "Mariana Enríquez" },
    { quote: "Una belleza nueva.", author: "Mariana Enríquez" },
    { quote: "Sería una quemada hermosa, una verdadera flor de fuego.", author: "Mariana Enríquez" }
];

const quotesBox = document.getElementById("quotesBox");
const quotesAuthor = document.getElementById("quotesAuthor");
const quotesContent = document.getElementById("quotesContent");

function changeQuote() {
    const quoteIndex = Math.floor(quotes.length * Math.random());
    quotesBox.innerText = `"${quotes[quoteIndex].quote}"`;
    quotesAuthor.innerText = `-${quotes[quoteIndex].author}`;
    if (quotes[quoteIndex].author == "Edgar Alan Poe") {
        quotesContent.style.backgroundColor = "var(--red)";
    } else if (quotes[quoteIndex].author == "H. P. Lovecraft") {
        quotesContent.style.backgroundColor = "var(--green)";
    } else {
        quotesContent.style.backgroundColor = "var(--blue)";
    }
}

changeQuote()