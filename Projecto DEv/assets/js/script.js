let slideIndex = 0;
showSlides();

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Oculta todos os slides
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 } // Reinicia no primeiro slide
    slides[slideIndex - 1].style.display = "block"; // Exibe o slide atual
    setTimeout(showSlides, 4000); // Troca de slide a cada 4 segundos
}



    // Array de frases para alternar
    const frases = [
        "Bem-vindo à Academia do Saber",
        "Transformando educação em aprendizado",
        "Seja protagonista do seu futuro",
        "Aprender é o primeiro passo para o sucesso"
    ];

    let fraseIndex = 0;
    const dynamicText = document.getElementById('dynamic-text');

    function trocarFrase() {
        // Adiciona a classe 'hidden' para suavizar a saída
        dynamicText.classList.add('hidden');

        // Espera 500ms antes de trocar a frase para coincidir com a transição
        setTimeout(() => {
            // Atualiza a frase
            fraseIndex = (fraseIndex + 1) % frases.length;
            dynamicText.textContent = frases[fraseIndex];

            // Remove a classe 'hidden' para suavizar a entrada
            dynamicText.classList.remove('hidden');
        }, 500);
    }

    // Alterna frases a cada 3 segundos
    setInterval(trocarFrase, 3000);


