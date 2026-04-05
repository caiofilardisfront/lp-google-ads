document.addEventListener('DOMContentLoaded', () => {
    const ctaBtn = document.querySelector('.btn-whatsapp-pill');

    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            // Dispara evento para DataLayer do GTM
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                'event': 'hero_cta_click',
                'location': 'hero_section',
                'action': 'fale_com_especialista'
            });
        });
    }

    // ==========================================
    // EFEITO COUNTER UP (NÚMEROS CRESCENTES)
    // ==========================================
    const counters = document.querySelectorAll('.counter-value');
    const animationDuration = 2000; // 2 segundos de duração da animação

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / animationDuration, 1);

            // Função de Easing (easeOutExpo) para desacelerar no final
            const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const currentVal = Math.floor(easeOutProgress * target);
            counter.innerText = currentVal;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target; // Garante o valor exato no final
            }
        };

        requestAnimationFrame(updateCounter);
    };

    // Observer para disparar a animação apenas quando a seção aparecer na tela
    const observerOptions = {
        root: null,
        threshold: 0.3 // Dispara quando 30% da seção estiver visível
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counterElements = entry.target.querySelectorAll('.counter-value');
                counterElements.forEach(counter => animateCounter(counter));
                // Desconecta o observer após disparar para animar apenas uma vez
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observa a seção inteira das métricas
    const metricsWrapper = document.querySelector('.metrics-wrapper');
    if (metricsWrapper) {
        counterObserver.observe(metricsWrapper);
    }

    // ==========================================
    // REVEAL ANIMATION - CARDS DE BENEFÍCIOS
    // ==========================================
    const benefitCards = document.querySelectorAll('.benefit-card');

    // Define o delay de transição para criar o efeito cascata
    benefitCards.forEach((card, index) => {
        // Cada card ganha +0.15s de atraso na animação
        card.style.transitionDelay = `${index * 0.15}s`;
    });

    // Configuração do Observer para a animação de entrada
    const cardsObserverOptions = {
        root: null,
        threshold: 0.2, // Dispara quando 20% do card aparece
        rootMargin: "0px 0px -50px 0px"
    };

    const cardsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Anima só uma vez
            }
        });
    }, cardsObserverOptions);

    // Observa cada card individualmente
    benefitCards.forEach(card => {
        cardsObserver.observe(card);
    });

    // ==========================================
    // SPACE LAUNCH (CARDS) & CIRCUIT ANIMATION
    // ==========================================

    // 1. Efeito de Entrada "Space Launch" (Blur to Clear)
    const moduleCards = document.querySelectorAll('.module-card');

    moduleCards.forEach((card, index) => {
        // Delay sequencial para o pouso dos módulos
        card.style.transitionDelay = `${index * 0.2}s`;
    });

    const launchObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('launched');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: "0px 0px -50px 0px" });

    moduleCards.forEach(card => launchObserver.observe(card));

    // 2. Animação da Linha de Circuito (Stroke Dashoffset) no Scroll
    const circuitPathDesktop = document.querySelector('.circuit-path');
    const circuitPathMobile = document.querySelector('.circuit-path-mobile');
    const commandSection = document.querySelector('.command-deck-section');

    // Função auxiliar para configurar o SVG Path
    const setupSVGPath = (path) => {
        if (!path) return;
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        return length;
    };

    const pathLengthDesktop = setupSVGPath(circuitPathDesktop);
    const pathLengthMobile = setupSVGPath(circuitPathMobile);

    window.addEventListener('scroll', () => {
        if (!commandSection) return;

        // Calcula o quanto o usuário já "scrollou" por esta seção especificamente
        const scrollPos = window.scrollY;
        const sectionTop = commandSection.offsetTop - window.innerHeight;
        const sectionHeight = commandSection.offsetHeight + window.innerHeight;

        let scrollPercentage = (scrollPos - sectionTop) / sectionHeight;

        // Limita a porcentagem entre 0 e 1
        if (scrollPercentage < 0) scrollPercentage = 0;
        if (scrollPercentage > 1) scrollPercentage = 1;

        // Anima Desktop
        if (circuitPathDesktop && window.innerWidth >= 768) {
            const drawLength = pathLengthDesktop * scrollPercentage;
            // Multiplica a velocidade de desenho para completar antes do fim da seção
            circuitPathDesktop.style.strokeDashoffset = Math.max(0, pathLengthDesktop - (drawLength * 1.5));
        }

        // Anima Mobile
        if (circuitPathMobile && window.innerWidth < 768) {
            const drawLength = pathLengthMobile * scrollPercentage;
            circuitPathMobile.style.strokeDashoffset = Math.max(0, pathLengthMobile - (drawLength * 1.5));
        }
    });

    // 3. Easter Egg (Opcional): Som tecnológico suave ao passar o mouse
    /*
    // Descomente esta parte se quiser ativar o som. É importante ter um arquivo de áudio leve.
    const hoverSound = new Audio('url-para-um-click-curto.mp3');
    hoverSound.volume = 0.2; // Volume bem baixo para não incomodar

    moduleCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Tenta tocar o som. O catch evita erros no console se o navegador bloquear o autoplay
            hoverSound.currentTime = 0;
            hoverSound.play().catch(e => {}); 
        });
    });
    */

    // ==========================================
    // EFEITO PARALLAX BACKGROUND (CASES)
    // ==========================================
    const parallaxBg = document.getElementById('parallax-bg');

    window.addEventListener('scroll', () => {
        if (parallaxBg) {
            // Move o fundo lentamente em relação ao scroll para criar profundidade
            const scrollOffset = window.scrollY * 0.15;
            parallaxBg.style.transform = `translateY(${scrollOffset}px)`;
        }
    });

    // ==========================================
    // EFEITO "ROI LOADER" (ANIMAÇÃO DE MOEDA)
    // ==========================================
    const currencyCounters = document.querySelectorAll('.roi-counter');
    const currencyAnimDuration = 2500; // 2.5 segundos

    const animateCurrency = (counter) => {
        // Pega o valor numérico exato do data-target (ex: 28542.00)
        const target = parseFloat(counter.getAttribute('data-target'));
        const startTime = performance.now();

        const updateCurrency = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / currencyAnimDuration, 1);

            // Easing out - Desacelera no final
            const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            // Calcula o valor atual
            const currentVal = easeOutProgress * target;

            // Formata para o padrão BRL (R$ X.XXX,XX)
            counter.innerText = currentVal.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

            if (progress < 1) {
                requestAnimationFrame(updateCurrency);
            } else {
                // Garante que o último frame seja exatamente o valor alvo
                counter.innerText = target.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                });
            }
        };

        requestAnimationFrame(updateCurrency);
    };

    // Observer dedicado para disparar a animação financeira apenas quando os cases aparecem
    const roiObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Seleciona o contador dentro deste case específico e anima
                const counter = entry.target.querySelector('.roi-counter');
                if (counter) {
                    animateCurrency(counter);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 }); // Dispara quando 40% do case estiver visível

    // Observa cada card de case individualmente
    document.querySelectorAll('.case-card').forEach(card => {
        roiObserver.observe(card);
    });

    // ==========================================
    // EFEITO MAGNETIC BUTTON E DECK SHUFFLE
    // ==========================================

    // 1. Magnetic Button
    const magneticBtn = document.querySelector('.magnetic-btn');

    if (magneticBtn) {
        magneticBtn.addEventListener('mousemove', (e) => {
            const rect = magneticBtn.getBoundingClientRect();

            // Encontra o centro do botão
            const xCenter = rect.left + rect.width / 2;
            const yCenter = rect.top + rect.height / 2;

            // Calcula a distância do mouse em relação ao centro (-1 a 1)
            const xAxis = (e.clientX - xCenter) / (rect.width / 2);
            const yAxis = (e.clientY - yCenter) / (rect.height / 2);

            // Aplica a tradução (máximo de 10px de movimento)
            // Usamos transiton 'none' no JS para que siga perfeitamente o mouse sem lag
            magneticBtn.style.transition = 'none';
            magneticBtn.style.transform = `translate(${xAxis * 10}px, ${yAxis * 10}px)`;
        });

        // Reseta a posição quando o mouse sai
        magneticBtn.addEventListener('mouseleave', () => {
            // Retorna a transição suave para voltar ao centro
            magneticBtn.style.transition = 'transform 0.3s ease';
            magneticBtn.style.transform = `translate(0px, 0px)`;
        });
    }

    // 2. Deck Shuffle Animation (Scroll Reveal)
    const deckTrigger = document.getElementById('deck-trigger');

    if (deckTrigger) {
        const deckObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Adiciona a classe que abre o leque
                    entry.target.classList.add('shuffled');
                    // Desobserva para manter aberto
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.4 // Dispara quando 40% da seção estiver na tela
        });

        deckObserver.observe(deckTrigger);
    }

    // ==========================================
    // DATA STREAM (CHARTS) E STEP HIGHLIGHT
    // ==========================================

    // 1. Data Stream Animation (Desenhando os gráficos SVG)
    const dashboardTrigger = document.getElementById('dashboard-trigger');
    const animatedLineChart = document.querySelector('.line-chart');
    const animatedDonutChart = document.querySelector('.donut-chart');

    if (dashboardTrigger) {
        const chartObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Adiciona a classe que engatilha as animações CSS
                    if (animatedLineChart) animatedLineChart.classList.add('draw-active');
                    if (animatedDonutChart) animatedDonutChart.classList.add('draw-active');
                    observer.unobserve(entry.target); // Roda apenas uma vez
                }
            });
        }, { threshold: 0.4 });

        chartObserver.observe(dashboardTrigger);
    }

    // 2. Step Highlight (Efeito de Acender os blocos na Rolagem)
    const steps = document.querySelectorAll('.step-box');

    // Define opções diferentes para que o observer atue conforme o elemento chega ao meio da tela
    const stepOptions = {
        root: null,
        rootMargin: '-20% 0px -40% 0px', // O trigger point é no terço médio/inferior da tela
        threshold: 0
    };

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('highlight-active');
            } else {
                // Se quiser que a luz apague quando sai da tela, mantenha esta linha.
                // Se quiser que fique aceso para sempre, apenas comente o 'else' inteiro.
                entry.target.classList.remove('highlight-active');
            }
        });
    }, stepOptions);

    steps.forEach(step => stepObserver.observe(step));

    // ==========================================
    // EFEITO REVEAL VS DIM (DUELO DE PERFORMANCE)
    // ==========================================
    const duelTrigger = document.getElementById('duel-trigger');

    if (duelTrigger) {
        const duelObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Adiciona a classe que engatilha a animação CSS (is-revealed)
                    entry.target.classList.add('is-revealed');

                    // Opcional: Desobservar para que a animação ocorra apenas 1 vez ao descer a tela
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3 // Dispara quando 30% da seção duelo estiver visível na tela
        });

        duelObserver.observe(duelTrigger);
    }

    // ==========================================
    // EFEITO CASCADE REVEAL (MULTIVERSO GOOGLE)
    // ==========================================
    const channelItems = document.querySelectorAll('.channel-item');
    const channelsTrigger = document.getElementById('channels-trigger');

    if (channelsTrigger && channelItems.length > 0) {

        // Aplica um delay sequencial em cada card de canal (0.1s de diferença)
        channelItems.forEach((item, index) => {
            // Apenas define o delay da transição para o translateY/opacity
            item.style.transitionDelay = `${index * 0.15}s`;
        });

        // Observer para engatilhar a entrada apenas quando a seção aparecer
        const channelsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Quando o container aparecer, revela todos os itens com seus delays
                    channelItems.forEach(card => card.classList.add('is-revealed'));

                    // Desobserva para a animação ocorrer apenas na primeira descida
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15 // Dispara quando 15% do container de canais estiver visível
        });

        channelsObserver.observe(channelsTrigger);
    }

    // ==========================================
    // EFEITO CONVERGÊNCIA SÍNCRONA (NÚCLEO)
    // ==========================================
    const coreTrigger = document.getElementById('core-trigger');

    if (coreTrigger) {
        const pairs = [
            document.querySelectorAll('.pair-1'),
            document.querySelectorAll('.pair-2'),
            document.querySelectorAll('.pair-3')
        ];

        const coreObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    // Revela os pares em cascata (Par 1 -> Par 2 -> Par 3)
                    pairs.forEach((pairNodeList, index) => {
                        setTimeout(() => {
                            pairNodeList.forEach(card => card.classList.add('is-revealed'));
                        }, index * 250); // 250ms de delay entre as linhas
                    });

                    // Desobserva para executar a animação apenas uma vez
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2 // Dispara quando 20% do bloco geral estiver na tela
        });

        coreObserver.observe(coreTrigger);
    }

    // ==========================================
    // EFEITO SLIDE-IN CONVERGENTE (ARCHITECTS)
    // ==========================================
    const architectsTrigger = document.getElementById('architects-trigger');
    const architectCards = document.querySelectorAll('.architect-card');

    if (architectsTrigger && architectCards.length > 0) {

        const architectsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    // Revela Giovanni (Esquerda) e Eugenio (Direita)
                    architectCards.forEach(card => card.classList.add('is-revealed'));

                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.3 // Dispara quando 30% do bloco geral aparecer
        });

        architectsObserver.observe(architectsTrigger);
    }

    // ==========================================
        // LAUNCHPAD: FORM VALIDATION & PERSISTENCE
        // ==========================================
        const leadForm = document.getElementById('lead-form');
        
        if (leadForm) {
            const inputs = leadForm.querySelectorAll('input, select');
            const formKey = 'pwup_lead_form_data';

            // 1. CARREGAR DADOS DO LOCAL STORAGE (Persistência)
            const loadFormData = () => {
                const savedData = localStorage.getItem(formKey);
                if (savedData) {
                    const parsedData = JSON.parse(savedData);
                    inputs.forEach(input => {
                        if (parsedData[input.name]) {
                            input.value = parsedData[input.name];
                            validateField(input); // Valida ao carregar
                        }
                    });
                }
            };

            // 2. SALVAR DADOS NO LOCAL STORAGE
            const saveFormData = () => {
                const formData = {};
                inputs.forEach(input => {
                    formData[input.name] = input.value;
                });
                localStorage.setItem(formKey, JSON.stringify(formData));
            };

            // 3. VALIDAÇÃO EM TEMPO REAL (Pulse Effect)
            const validateField = (input) => {
                const group = input.closest('.input-group');
                let isValid = true;

                // Regras básicas
                if (input.required && !input.value.trim()) {
                    isValid = false;
                } else if (input.type === 'email' && input.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    isValid = emailRegex.test(input.value);
                } else if (input.type === 'tel' && input.value) {
                    // Remove não-números para checar comprimento mínimo
                    const numbersOnly = input.value.replace(/\D/g, '');
                    isValid = numbersOnly.length >= 10; 
                }

                // Aplica as classes CSS
                if (input.value.trim() !== '') {
                    if (isValid) {
                        group.classList.remove('is-invalid');
                        group.classList.add('is-valid');
                    } else {
                        group.classList.remove('is-valid');
                        group.classList.add('is-invalid');
                    }
                } else {
                    // Reseta se estiver vazio (mas mostra erro se tentar enviar)
                    group.classList.remove('is-valid', 'is-invalid');
                }

                return isValid;
            };

            // Event Listeners para Digitação/Mudança
            inputs.forEach(input => {
                input.addEventListener('input', () => {
                    validateField(input);
                    saveFormData();
                });
                input.addEventListener('change', () => {
                    validateField(input);
                    saveFormData();
                });
            });

            // 4. ENVIO DO FORMULÁRIO E EVENTOS (GTM/PIXEL)
            leadForm.addEventListener('submit', (e) => {
                e.preventDefault(); // Impede o reload da página
                
                let isFormValid = true;
                
                // Valida todos os campos forçadamente
                inputs.forEach(input => {
                    const valid = validateField(input);
                    if (!valid && input.required) {
                        input.closest('.input-group').classList.add('is-invalid');
                        isFormValid = false;
                    }
                });

                if (isFormValid) {
                    // SIMULAÇÃO: Evento Google Tag Manager / DataLayer
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({
                        'event': 'generate_lead',
                        'form_name': 'orcamento_lp',
                        'investimento': document.getElementById('investimento').value
                    });

                    // SIMULAÇÃO: Facebook Pixel
                    if(typeof fbq === 'function') {
                        fbq('track', 'Lead');
                    }

                    // Feedback de Sucesso na Interface
                    const submitBtn = document.getElementById('submit-btn');
                    const successMsg = document.getElementById('form-success');
                    
                    submitBtn.style.display = 'none';
                    successMsg.style.display = 'block';

                    // Limpa Formulário e Local Storage
                    leadForm.reset();
                    inputs.forEach(input => input.closest('.input-group').classList.remove('is-valid', 'is-invalid'));
                    localStorage.removeItem(formKey);
                }
            });

            // Inicializa dados salvos
            loadFormData();
        }

        // ==========================================
        // DATA ACCORDIONS (FAQ) E ACESSIBILIDADE
        // ==========================================
        const faqQuestions = document.querySelectorAll('.faq-question');

        if (faqQuestions.length > 0) {
            faqQuestions.forEach(question => {
                question.addEventListener('click', () => {
                    const currentItem = question.closest('.faq-item');
                    const isExpanded = question.getAttribute('aria-expanded') === 'true';

                    // 1. Opcional: Fechar todos os outros acordeões antes de abrir este
                    // Se quiser que vários fiquem abertos ao mesmo tempo, remova este bloco forEach
                    document.querySelectorAll('.faq-item').forEach(item => {
                        if (item !== currentItem) {
                            item.classList.remove('is-open');
                            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                        }
                    });

                    // 2. Toggle do item atual
                    if (!isExpanded) {
                        currentItem.classList.add('is-open');
                        question.setAttribute('aria-expanded', 'true');
                    } else {
                        currentItem.classList.remove('is-open');
                        question.setAttribute('aria-expanded', 'false');
                    }
                });
            });
        }
});