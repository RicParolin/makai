// ================= NAVBAR SCROLL =================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// ================= MENU MOBILE =================
// 1. Pegamos o botão e a lista de links
const menuToggle = document.querySelector('#mobile-menu');
const navMenu = document.querySelector('.navbar ul');

// 2. Ouvimos o clique no botão
menuToggle.addEventListener('click', () => {
    // 3. O 'toggle' funciona como um interruptor: liga e desliga a classe 'active'
    navMenu.classList.toggle('active');
});

// Fechar o menu mobile automaticamente ao clicar em um link
const navLinks = document.querySelectorAll('.navbar ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active'); // Esconde o menu de volta
    });
});



// ================= HERO  ROTATION =================

const slider = document.querySelector('.hero-slider');

const slides = document.querySelectorAll('.hero-slide');

let currentIndex = 0;

const totalSlides = slides.length;

function nextSlide() {
    currentIndex++;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }

    slider.style.transform = `translateX(-${currentIndex * 25}%)`;
}

setInterval(nextSlide, 6000);


// ================= SCROLL REVEAL (O Radar de Animação) =================


const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show-reveal');


        }
    });
});


const hiddenElements = document.querySelectorAll('.hidden-reveal');


hiddenElements.forEach((el) => observer.observe(el));




// ================= SISTEMA DE LIKES DINÂMICOS =================

// 1. Pegamos todos os botões de like da página
const likeButtons = document.querySelectorAll('.like-btn');

// 2. Para CADA botão, vamos adicionar um ouvinte de cliques
likeButtons.forEach(button => {
    button.addEventListener('click', function () {

        // Achamos o coração e o número DENTRO do botão específico que foi clicado
        const heartIcon = this.querySelector('.heart-icon');
        const countSpan = this.querySelector('.like-count');

        // Pegamos o número que está lá e transformamos em matemática (Inteiro)
        let currentCount = parseInt(countSpan.textContent);

        // Verificamos se já curtimos ou não usando a memória do HTML (data-liked)
        const isLiked = this.getAttribute('data-liked') === 'true';

        if (isLiked) {
            // Se já estava curtido, a pessoa está REMOVENDO o like
            currentCount--;
            heartIcon.textContent = '🤍'; // Volta pro coração vazio
            this.setAttribute('data-liked', 'false'); // Atualiza a memória
            this.classList.remove('liked'); // Tira a cor vermelha do CSS
        } else {
            // Se NÃO estava curtido, a pessoa está DANDO o like
            currentCount++;
            heartIcon.textContent = '❤️'; // Troca pro coração vermelho
            this.setAttribute('data-liked', 'true'); // Atualiza a memória
            this.classList.add('liked'); // Aciona a cor vermelha do CSS

            // Efeito extra foda: Faz o coração dar um "pulo" rápido e voltar
            this.style.transform = 'scale(1.3)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        }

        // Atualiza o texto na tela com o novo número matematicamente calculado!
        countSpan.textContent = currentCount;
    });
});



// ================= PREVISÃO DE ONDAS (GIRO PELO BRASIL COM MAPA) =================

const surfSpots = [
    { name: "MARESIAS, SP", lat: -23.79, lon: -45.55 },
    { name: "SAQUAREMA, RJ", lat: -22.93, lon: -42.51 },
    { name: "ITAMAMBUCA, SP", lat: -23.40, lon: -45.00 },
    { name: "JOAQUINA, SC", lat: -27.63, lon: -48.45 },
    { name: "CACIMBA DO PADRE, PE", lat: -3.85, lon: -32.44 }
];

let currentSpotIndex = 0;

async function getWaveForecast() {
    const spot = surfSpots[currentSpotIndex];

    // 1. Pegamos os elementos (agora pegamos todos os CARDS de uma vez!)
    const mapIframe = document.getElementById('google-map');
    const title = document.getElementById('forecast-location-name');
    const cards = document.querySelectorAll('.forecast-card');

    const waveHeight = document.getElementById('wave-height');
    const waveClimate = document.getElementById('wave-climate');
    const waveWind = document.getElementById('wave-wind');

    // 2. Apaga a luz de todo mundo de uma vez (Fade Out)
    mapIframe.classList.add('fade-out');
    title.classList.add('fade-out');
    cards.forEach(card => card.classList.add('fade-out')); // Apaga as 3 caixas!

    setTimeout(async () => {

        title.textContent = `PREVISÃO: ${spot.name}`;
        mapIframe.src = `https://maps.google.com/maps?q=${spot.lat},${spot.lon}&t=k&z=14&output=embed`;
        try {
            // A MÁGICA: Promise.all busca em 2 APIs ao mesmo tempo!
            const [marineResponse, weatherResponse] = await Promise.all([
                // API 1: Dados do mar
                fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lon}&current=wave_height&timezone=America%2FSao_Paulo`),
                // API 2: Dados de clima e vento na orla
                fetch(`https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m,wind_speed_10m&timezone=America%2FSao_Paulo`)
            ]);

            const marineData = await marineResponse.json();
            const weatherData = await weatherResponse.json();

            // Extraindo os dados
            const tamanho = marineData.current.wave_height;
            const tempAr = Math.round(weatherData.current.temperature_2m); // Arredonda a temperatura
            const vento = weatherData.current.wind_speed_10m;

            // Truque de front-end: simulando a água levemente mais fria que o ar
            const tempAgua = tempAr - 2;

            // Injetando os dados na tela
            waveHeight.textContent = `${tamanho}m`;
            waveClimate.textContent = `${tempAr}°C / ${tempAgua}°C`;
            waveWind.textContent = `${vento} km/h`;

        } catch (error) {
            console.error(`Erro ao buscar a previsão para ${spot.name}:`, error);
            waveHeight.textContent = "--";
            waveClimate.textContent = "--";
            waveWind.textContent = "--";
        }

        // 4. Acende a luz de todo mundo de volta (Fade In)
        setTimeout(() => {
            mapIframe.classList.remove('fade-out');
            title.classList.remove('fade-out');
            cards.forEach(card => card.classList.remove('fade-out')); // Acende as 3 caixas
        }, 300);

    }, 500);

    currentSpotIndex++;
    if (currentSpotIndex >= surfSpots.length) {
        currentSpotIndex = 0;
    }
}


getWaveForecast();
setInterval(getWaveForecast, 10000);




// ================= CLUBE MAKAI (VALIDAÇÃO DE FORMULÁRIO) =================

const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const successMessage = document.getElementById('success-message');

form.addEventListener('submit', function (event) {
    // ESSENCIAL: Impede o navegador de recarregar a página ao clicar em "Enviar"
    event.preventDefault();

    const emailValue = emailInput.value;

    // Regra de negócio simples: tem que ter '@' e um '.' no texto digitado
    if (emailValue.includes('@') && emailValue.includes('.')) {

        // Se deu bom: Escondemos o formulário inteiro e mostramos o painel de sucesso
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');


    } else {
        emailInput.classList.add('error-shake');

        setTimeout(() => {
            emailInput.classList.remove('error-shake');
        }, 400);
    }
});