// ===============================
// RESERVA PELO WHATSAPP
// ===============================


const formulario = document.getElementById("formReserva");


formulario.addEventListener("submit", function(event){

    event.preventDefault();


    let nome = document.getElementById("nome").value;

    let telefone = document.getElementById("telefone").value;

    let data = document.getElementById("data").value;

    let hora = document.getElementById("hora").value;

    let pessoas = document.getElementById("pessoas").value;



    let mensagem = 
`Olá, Villa Portal Bar! 🍻

Gostaria de reservar uma mesa:

👤 Nome: ${nome}

📞 Telefone: ${telefone}

📅 Data: ${data}

⏰ Horário: ${hora}

👥 Pessoas: ${pessoas}

Obrigado!`;


    let numero = "5511996782120";


    let url = 
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


    window.open(url, "_blank");


});




// ===============================
// ANIMAÇÃO AO APARECER NA TELA
// ===============================


const elementos = document.querySelectorAll(
"section, .card, .evento, .item"
);



const observer = new IntersectionObserver((entradas)=>{


    entradas.forEach((entrada)=>{


        if(entrada.isIntersecting){

            entrada.target.style.opacity="1";

            entrada.target.style.transform="translateY(0)";

        }


    });


});



elementos.forEach((elemento)=>{


    elemento.style.opacity="0";

    elemento.style.transform="translateY(40px)";

    elemento.style.transition="0.8s";


    observer.observe(elemento);


});




// ===============================
// ANO AUTOMÁTICO NO FOOTER
// ===============================


let ano = new Date().getFullYear();


let footer = document.querySelector("footer p:last-child");


if(footer){

    footer.innerHTML = 
    `© ${ano} Villa Portal Bar`;

}