document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Menu Mobile ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // --- 2. Scroll da Navbar ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Lógica do Quiz Coffee Finder ---
    const steps = document.querySelectorAll('.quiz-step');
    const progressBar = document.getElementById('progress-bar');
    const btnPrev = document.getElementById('btn-prev');
    const stepIndicator = document.getElementById('step-indicator');
    const btnRestart = document.getElementById('btn-restart');
    const quizNav = document.getElementById('quiz-nav');

    let currentStep = 1;
    const totalSteps = 4;
    const answers = {};

    // Dados dos Perfis de Café recomendados
    const coffeeProfiles = {
        claro_frutado: {
            title: "Arábica de Altitude - Torra Clara",
            subtitle: "Ideal para Filtros (V60, Chemex) e Notas Complexas",
            description: "Com base nas suas preferências, você vai amar um café da espécie <strong>Arábica</strong> cultivado em altas altitudes com uma <strong>Torra Clara</strong>. Esse perfil preserva toda a acidez natural e frescor do grão, trazendo notas de frutas cítricas, flores e chá. É uma bebida leve, elegante e perfeita para ser apreciada sem açúcar em métodos filtrados.",
            sweetness: 60,
            acidity: 90,
            body: 40,
            regions: "Mantiqueira de Minas ou Caparaó (Altitudes acima de 1.200m). Processo Lavado.",
            tip: "Use métodos de filtro de papel (como Hario V60). Proporção sugerida: 7g a 10g para cada 100ml de água mineral quente (cerca de 93°C, logo após levantar fervura)."
        },
        media_classico: {
            title: "Arábica Gourmet - Torra Média",
            subtitle: "Equilíbrio Supremo e Doçura Marcante",
            description: "Você prefere o equilíbrio ideal de sabor! O grão recomendado para você é o <strong>Arábica de Torra Média</strong>. Esta torra carameliza os açúcares naturais do grão sem queimá-los, resultando em um café redondo com notas de chocolate ao leite, caramelo e avelã. Possui acidez média equilibrada e corpo aveludado.",
            sweetness: 85,
            acidity: 55,
            body: 70,
            regions: "Alta Mogiana paulista ou Cerrado Mineiro (Altitudes entre 900m e 1.100m). Processo Natural.",
            tip: "Fica excelente tanto em filtros de papel quanto no filtro de metal (Prensa Francesa) ou Espresso. Uma moagem média garante a extração perfeita do caramelo."
        },
        encorpado_leite: {
            title: "Arábica Encorpado - Torra Média/Escura",
            subtitle: "Base perfeita para Espresso e Misturas com Leite",
            description: "Para você, o café deve ter presença física! Recomendamos um café <strong>Arábica de Torra Média-Escura</strong> de regiões quentes. Esse processo maximiza o corpo e a densidade da bebida, trazendo notas de chocolate amargo, cacau e nozes tostadas. É a escolha perfeita para encantar em espressos ou para combinar com leite.",
            sweetness: 70,
            acidity: 30,
            body: 85,
            regions: "Mogiana ou Norte de Minas (Altitudes médias). Processo Natural ou Cereja Descascado.",
            tip: "Perfeito para cafeteira Italiana (Moka), Espresso caseiro ou Aeropress. Suporta muito bem a adição de leite, mantendo a potência do sabor do café."
        },
        blend_intenso: {
            title: "Blend Intenso (Arábica + Robusta)",
            subtitle: "Para quem ama força, cafeína e amargor tradicional",
            description: "Seu perfil pede um café forte e estimulante. A melhor escolha para você é um <strong>Blend de Arábica com Robusta (Conilon)</strong>. O Robusta adiciona corpo, uma dose extra de cafeína e um amargor robusto clássico, enquanto o Arábica traz aroma. É o café ideal para quem procura energia máxima e o sabor tradicional do espresso europeu.",
            sweetness: 40,
            acidity: 15,
            body: 95,
            regions: "Blends combinando Arábica de Minas Gerais com Robusta do Espírito Santo ou Rondônia.",
            tip: "Prepare no Espresso ou na cafeteira Italiana (Moka) usando moagem média-fina. Ideal para tomar com açúcar ou para quem precisa daquela dose energética intensa pela manhã."
        }
    };

    // Função para atualizar o Quiz visualmente
    function updateQuiz() {
        // Ocultar todas as etapas
        steps.forEach(step => step.classList.remove('active'));
        
        // Exibir a etapa atual
        const currentStepEl = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
        if (currentStepEl) {
            currentStepEl.classList.add('active');
        }

        // Atualizar barra de progresso
        const progressPercentage = ((currentStep - 1) / totalSteps) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Atualizar indicador de passo
        if (currentStep <= totalSteps) {
            stepIndicator.textContent = `Passo ${currentStep} de ${totalSteps}`;
            btnPrev.disabled = currentStep === 1;
            quizNav.style.display = 'flex';
        } else {
            quizNav.style.display = 'none';
            progressBar.style.width = '100%';
        }
    }

    // Gerenciar cliques nas opções
    const optButtons = document.querySelectorAll('.quiz-opt-btn');
    optButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const stepEl = btn.closest('.quiz-step');
            const stepNum = parseInt(stepEl.getAttribute('data-step'));
            const value = btn.getAttribute('data-value');

            // Salvar resposta
            answers[`q${stepNum}`] = value;

            // Destacar botão selecionado na etapa atual
            stepEl.querySelectorAll('.quiz-opt-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            // Ir para a próxima etapa com um pequeno delay para melhor UX
            setTimeout(() => {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateQuiz();
                } else {
                    showResults();
                }
            }, 300);
        });
    });

    // Botão Voltar
    btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateQuiz();
        }
    });

    // Função para calcular o resultado
    function calculateResult() {
        const q1 = answers.q1;
        const q2 = answers.q2;
        const q3 = answers.q3;
        const q4 = answers.q4;

        // Regra 1: Café Forte, Intenso ou Alta cafeína
        if (q1 === 'strong_bitter' || q3 === 'high') {
            return 'blend_intenso';
        }

        // Regra 2: Notas frutadas, alta acidez e gosta de exóticos
        if (q1 === 'acid_fruit' && q4 === 'love_it') {
            return 'claro_frutado';
        }

        // Regra 3: Gosta de café com leite ou prefere cafés bem encorpados
        if (q2 === 'milk') {
            return 'encorpado_leite';
        }

        // Regra padrão: Clássico e equilibrado (Torra Média)
        return 'media_classico';
    }

    // Exibir página de resultados
    function showResults() {
        const resultKey = calculateResult();
        const profile = coffeeProfiles[resultKey];

        // Atualizar textos do DOM
        document.getElementById('result-title').textContent = profile.title;
        document.getElementById('result-subtitle').textContent = profile.subtitle;
        document.getElementById('result-description').innerHTML = profile.description;
        document.getElementById('result-regions').textContent = profile.regions;
        document.getElementById('result-brew-tip').textContent = profile.tip;

        // Atualizar barras de estatísticas
        // Primeiro resetar a largura para 0 para ativar o efeito de transição
        document.getElementById('bar-sweetness').style.width = '0%';
        document.getElementById('bar-acidity').style.width = '0%';
        document.getElementById('bar-body').style.width = '0%';

        // Ocultar quiz e mostrar resultado
        steps.forEach(step => step.classList.remove('active'));
        const resultStep = document.getElementById('quiz-result');
        resultStep.classList.add('active');
        
        quizNav.style.display = 'none';
        progressBar.style.width = '100%';

        // Ativar as barras animadas após o render
        setTimeout(() => {
            document.getElementById('bar-sweetness').style.width = `${profile.sweetness}%`;
            document.getElementById('bar-acidity').style.width = `${profile.acidity}%`;
            document.getElementById('bar-body').style.width = `${profile.body}%`;
        }, 150);
    }

    // Reiniciar o quiz
    btnRestart.addEventListener('click', () => {
        currentStep = 1;
        // Limpar respostas e estilos selecionados
        for (const key in answers) {
            delete answers[key];
        }
        optButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Voltar ao passo 1
        updateQuiz();
    });

    // Inicialização do Quiz
    updateQuiz();
});
