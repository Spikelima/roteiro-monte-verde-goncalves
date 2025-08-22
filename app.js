// Travel Dashboard JavaScript
class TravelDashboard {
    constructor() {
        this.data = {
            custos_resumo: {
                cenario_medio: 8020,
                cenario_luxo: 12290,
                moeda: "BRL"
            },
            itinerario: [
                {
                    dia: 1,
                    data: "12/09",
                    titulo: "Salvador → São Paulo → Monte Verde",
                    atividades: {
                        manha: "Embarque cedo em Salvador (voo direto pela Azul)",
                        tarde: "Chegada SP (14h), retirada carro Congonhas, viagem Monte Verde (2h30, 136km)",
                        noite: "Check-in cabana, jantar romântico no Restaurante Texas ou Confraria"
                    },
                    cidade: "Monte Verde"
                },
                {
                    dia: 2,
                    data: "13/09", 
                    titulo: "Monte Verde - Natureza e Aventura",
                    atividades: {
                        manha: "Trilha leve no Parque Oschin (fauna local, mirantes)",
                        tarde: "Mega Tirolesa Fazenda Radical - 2 etapas: 500m e 550m (R$ 120 pp)",
                        noite: "Degustação chocolates artesanais na vila, passeio romântico"
                    },
                    cidade: "Monte Verde"
                },
                {
                    dia: 3,
                    data: "14/09",
                    titulo: "Monte Verde - Romântico & Diversão", 
                    atividades: {
                        manha: "Café da manhã especial na cabana com vista",
                        tarde: "Mirante Miguel Juliano (360°), chocolaterias, patinação no gelo (R$ 80 pp)",
                        noite: "Jantar Villa Donna Bistrô ou Restaurante Renascer (música ao vivo)"
                    },
                    cidade: "Monte Verde"
                },
                {
                    dia: 4,
                    data: "15/09",
                    titulo: "Transição Monte Verde → Gonçalves",
                    atividades: {
                        manha: "Check-out, despedida de Monte Verde",
                        tarde: "Deslocamento cênico 80km (1h40), check-in cabana Gonçalves, piquenique",
                        noite: "Jantar intimista em restaurante local ou delivery romântico na cabana"
                    },
                    cidade: "Gonçalves"
                },
                {
                    dia: 5,
                    data: "16/09",
                    titulo: "Cachoeiras e Trilhas Gonçalves",
                    atividades: {
                        manha: "Trilhas: Cachoeira Sete Quedas, do Retiro, das Andorinhas (R$ 15 pp)",
                        tarde: "Almoço no Restaurante Sauá (comida mineira contemporânea), relax na cabana",
                        noite: "Degustação vinhos e queijos artesanais, música ao vivo no centro"
                    },
                    cidade: "Gonçalves"
                },
                {
                    dia: 6,
                    data: "17/09",
                    titulo: "Sabores da Mantiqueira",
                    atividades: {
                        manha: "Spa na pousada ou birdwatching nas trilhas",
                        tarde: "Cervejaria 3 Orelhas - degustação cervejas artesanais com petiscos (R$ 80 pp)",
                        noite: "Jantar no Janelas com Tramela ou experiência gastronômica na cabana"
                    },
                    cidade: "Gonçalves"
                },
                {
                    dia: 7,
                    data: "19/09",
                    titulo: "Retorno Gonçalves → São Paulo → Salvador",
                    atividades: {
                        manha: "Café especial de despedida, últimas fotos nas montanhas",
                        tarde: "Viagem de retorno para Congonhas (245km, 3h), entrega do carro",
                        noite: "Voo São Paulo-Salvador, chegada à noite em casa"
                    },
                    cidade: "Retorno"
                }
            ],
            cabanas: {
                monte_verde: {
                    categoria_media: [
                        {
                            nome: "Chalés Alto dos Pires",
                            descricao: "Ambiente intimista com lareira e vista panorâmica das montanhas. Perfeito para casais em busca de privacidade.",
                            amenidades: ["Lareira", "Vista panorâmica", "Privacidade total", "Café da manhã"],
                            preco_noite: 350,
                            link: "http://www.chalesaltodospires.com.br"
                        },
                        {
                            nome: "Pousada Canto da Nascente", 
                            descricao: "Cabana charmosa com varanda integrada à natureza e atendimento personalizado para casais.",
                            amenidades: ["Varanda natural", "Atendimento personalizado", "Jardim privativo", "Wi-Fi"],
                            preco_noite: 350,
                            link: "https://cantodanascente.com.br"
                        }
                    ],
                    categoria_luxo: [
                        {
                            nome: "Carícia do Vento Pousada Boutique",
                            descricao: "Cabanas amplas com spa integrado, piscina aquecida e ambiente sofisticado nas montanhas.", 
                            amenidades: ["Spa completo", "Piscina aquecida", "Decoração sofisticada", "Serviço de quarto"],
                            preco_noite: 600,
                            link: "http://www.pousadacariciadovento.com.br"
                        },
                        {
                            nome: "Hortênsias Pousada Boutique",
                            descricao: "Cabana romântica com decoração elegante, suíte com banheira e jardim privativo exclusivo.",
                            amenidades: ["Banheira romântica", "Jardim privativo", "Decoração elegante", "Bar privativo"],
                            preco_noite: 600,
                            link: "http://hortensiaspousada.com.br"
                        }
                    ]
                },
                goncalves: {
                    categoria_media: [
                        {
                            nome: "Chalés Vale das Araucárias",
                            descricao: "Refúgio sereno com vista panorâmica e café da manhã artesanal. Ideal para relaxar na natureza.",
                            amenidades: ["Vista panorâmica", "Café artesanal", "Ambiente sereno", "Trilhas próximas"],
                            preco_noite: 400,
                            link: "https://instagram.com/valedasaraucarias_"
                        },
                        {
                            nome: "Chalé Caminho da Montanha",
                            descricao: "Conforto aconchegante próximo do centro com ambiente rústico típico da serra.",
                            amenidades: ["Localização central", "Conforto moderno", "Ambiente rústico", "Estacionamento"],
                            preco_noite: 400,
                            link: "https://www.instagram.com/chalecaminhodamontanha/"
                        }
                    ],
                    categoria_luxo: [
                        {
                            nome: "LUTS Chalés - Cabanas Boutique",
                            descricao: "Estrutura moderna com banheira de hidromassagem, sauna e cozinha gourmet completa.",
                            amenidades: ["Hidromassagem", "Sauna privativa", "Cozinha gourmet", "Arquitetura moderna", "Jardins privativos"],
                            preco_noite: 1200,
                            link: "http://luts.com.br"
                        },
                        {
                            nome: "Cabana Silfra",
                            descricao: "Vista panorâmica única com ofurô duplo, wifi satelital e tecnologia de ponta.",
                            amenidades: ["Ofurô duplo", "Vista 360°", "Wifi satelital", "Tecnologia avançada", "Privacidade total"],
                            preco_noite: 1200,
                            link: "https://pousadastop.com.br/Cabana-Silfra"
                        },
                        {
                            nome: "Refúgio do Horizonte",
                            descricao: "Claraboia de vidro para contemplar as estrelas, lareira a lenha e ofurô com vista serra.",
                            amenidades: ["Claraboia de vidro", "Lareira a lenha", "Ofurô panorâmico", "Vista da serra", "Romantismo total"],
                            preco_noite: 1200,
                            link: "https://www.holmy.com.br/hospedagem/refugio-do-horizonte/"
                        }
                    ]
                }
            },
            restaurantes: {
                monte_verde: [
                    {
                        nome: "Restaurante Texas Monte Verde",
                        tipo: "Fondue/Mineira",
                        ambiente: "Rústico aconchegante",
                        preco: "$$",
                        destaque: "Fondue tradicional e pratos mineiros",
                        especialidade: "Fondue de queijo e chocolate",
                        romantico: true
                    },
                    {
                        nome: "Confraria",
                        tipo: "Gastropub",
                        ambiente: "Sofisticado moderno", 
                        preco: "$$$",
                        destaque: "Menu degustação harmonizado",
                        especialidade: "Cervejas artesanais e pratos autorais",
                        romantico: true
                    },
                    {
                        nome: "Villa Donna Bistrô",
                        tipo: "Italiana",
                        ambiente: "Romântico elegante",
                        preco: "$$",
                        destaque: "Vista panorâmica e terraço",
                        especialidade: "Massas artesanais e vinhos",
                        romantico: true
                    },
                    {
                        nome: "Restaurante Mamma Tera",
                        tipo: "Italiana",
                        ambiente: "Aconchegante familiar",
                        preco: "$$",
                        destaque: "Lareira e ambiente intimista",
                        especialidade: "Pizza artesanal e risotos",
                        romantico: true
                    },
                    {
                        nome: "Restaurante Renascer",
                        tipo: "Contemporânea",
                        ambiente: "Elegante descontraído",
                        preco: "$$",
                        destaque: "Música ao vivo e drinks especiais",
                        especialidade: "Pratos autorais e coquetéis",
                        romantico: true
                    }
                ],
                goncalves: [
                    {
                        nome: "Cervejaria 3 Orelhas",
                        tipo: "Cervejaria artesanal",
                        ambiente: "Descontraído rústico",
                        preco: "$$$",
                        destaque: "Cervejas artesanais premiadas",
                        especialidade: "Degustação com harmonização",
                        romantico: false
                    },
                    {
                        nome: "Restaurante Sauá",
                        tipo: "Mineira contemporânea",
                        ambiente: "Rústico elegante",
                        preco: "$$",
                        destaque: "Vista das montanhas e ingredientes locais",
                        especialidade: "Comida mineira gourmet",
                        romantico: true
                    },
                    {
                        nome: "Janelas com Tramela",
                        tipo: "Mineira tradicional",
                        ambiente: "Tradicional acolhedor",
                        preco: "$$", 
                        destaque: "Música ao vivo e arquitetura típica",
                        especialidade: "Pratos tradicionais mineiros",
                        romantico: true
                    },
                    {
                        nome: "Sabores da Mantiqueira",
                        tipo: "Regional orgânica",
                        ambiente: "Intimista natural",
                        preco: "$$",
                        destaque: "Ingredientes orgânicos da região",
                        especialidade: "Farm-to-table e produtos locais",
                        romantico: true
                    }
                ]
            },
            atividades: [
                {
                    nome: "Mega Tirolesa Fazenda Radical",
                    tipo: "aventura",
                    preco: 120,
                    duracao: "40 min",
                    dificuldade: "Média",
                    romantico: false,
                    descricao: "Duas etapas emocionantes de 500m e 550m a mais de 70m de altura"
                },
                {
                    nome: "Escola de Falcoaria",
                    tipo: "educativa",
                    preco: 100,
                    duracao: "1h30",
                    dificuldade: "Fácil", 
                    romantico: true,
                    descricao: "Interação com aves de rapina em ambiente natural"
                },
                {
                    nome: "Patinação no Gelo",
                    tipo: "diversao",
                    preco: 80,
                    duracao: "30 min",
                    dificuldade: "Fácil",
                    romantico: true,
                    descricao: "Pista de patinação coberta para todas as idades"
                },
                {
                    nome: "Trilhas Cachoeiras Gonçalves",
                    tipo: "natureza",
                    preco: 15,
                    duracao: "3-4h",
                    dificuldade: "Média",
                    romantico: true,
                    descricao: "Cachoeira Sete Quedas, do Retiro e das Andorinhas"
                },
                {
                    nome: "Mirante Miguel Juliano",
                    tipo: "contemplacao",
                    preco: 0,
                    duracao: "1h",
                    dificuldade: "Fácil",
                    romantico: true,
                    descricao: "Vista panorâmica 360° das montanhas da região"
                },
                {
                    nome: "Parque Oschin",
                    tipo: "natureza",
                    preco: 25,
                    duracao: "2h",
                    dificuldade: "Fácil",
                    romantico: true,
                    descricao: "Trilhas entre araucárias com fauna local"
                },
                {
                    nome: "Degustação Chocolaterias",
                    tipo: "gastronomia",
                    preco: 50,
                    duracao: "1h",
                    dificuldade: "Fácil",
                    romantico: true,
                    descricao: "Tour pelas chocolaterias artesanais da vila"
                },
                {
                    nome: "Cervejaria 3 Orelhas Tour",
                    tipo: "gastronomia",
                    preco: 80,
                    duracao: "2h",
                    dificuldade: "Fácil",
                    romantico: false,
                    descricao: "Visita guiada com degustação e petiscos"
                }
            ],
            custos_detalhados: {
                transporte: {
                    passagens_aereas: 2000,
                    aluguel_carro: 700,
                    combustivel: 290
                },
                hospedagem_medio: {
                    monte_verde: 1050,
                    goncalves: 1200
                },
                hospedagem_luxo: {
                    monte_verde: 1800,
                    goncalves: 3600
                },
                alimentacao: {
                    medio: 1680,
                    luxo: 2800
                },
                atividades: 1100
            }
        };

        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupTabs();
        this.renderTimeline();
        this.renderCabins();
        this.renderRestaurants();
        this.renderActivities();
        this.renderCostChart();
        this.setupActivityFilters();
    }

    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;

                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Add active class to clicked button and corresponding content
                button.classList.add('active');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    setupActivityFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                this.currentFilter = filter;

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Re-render activities with filter
                this.renderActivities();
            });
        });
    }

    renderTimeline() {
        const container = document.getElementById('timeline-container');
        if (!container) return;

        const html = this.data.itinerario.map(dia => `
            <div class="timeline-item" data-day="${dia.dia}">
                <h4>Dia ${dia.dia} (${dia.data}) - ${dia.titulo}</h4>
                <div class="activity-section">
                    <strong>🌅 Manhã:</strong> ${dia.atividades.manha}
                </div>
                <div class="activity-section">
                    <strong>☀️ Tarde:</strong> ${dia.atividades.tarde}
                </div>
                <div class="activity-section">
                    <strong>🌙 Noite:</strong> ${dia.atividades.noite}
                </div>
                <div class="city-badge">
                    📍 ${dia.cidade}
                </div>
            </div>
        `).join('');

        container.innerHTML = html;
    }

    renderCabins() {
        const container = document.getElementById('cabins-container');
        if (!container) return;

        let html = '';

        // Monte Verde
        html += '<h4 style="color: var(--color-primary); margin-bottom: 1rem; font-size: 1.4rem;">🏔️ Monte Verde - Serra da Mantiqueira</h4>';
        html += '<div class="cards-grid">';

        [...this.data.cabanas.monte_verde.categoria_media, ...this.data.cabanas.monte_verde.categoria_luxo].forEach(cabana => {
            const isLuxury = cabana.preco_noite >= 600;
            html += `
                <div class="card ${isLuxury ? 'luxury-cabin' : 'regular-cabin'}">
                    <h4>${cabana.nome} ${isLuxury ? '✨' : ''}</h4>
                    <div class="card-meta">💰 R$ ${cabana.preco_noite.toLocaleString()}/noite</div>
                    <p>${cabana.descricao}</p>
                    <div class="card-tags">
                        ${cabana.amenidades.map(amenidade => `<span class="tag">${amenidade}</span>`).join('')}
                    </div>
                    ${cabana.link ? `<a href="${cabana.link}" target="_blank" style="color: var(--color-primary); text-decoration: none; font-weight: 500; margin-top: 1rem; display: inline-block;">🔗 Ver mais detalhes</a>` : ''}
                </div>
            `;
        });

        html += '</div>';

        // Gonçalves
        html += '<h4 style="color: var(--color-primary); margin: 2rem 0 1rem 0; font-size: 1.4rem;">🏞️ Gonçalves - Coração da Mantiqueira</h4>';
        html += '<div class="cards-grid">';

        [...this.data.cabanas.goncalves.categoria_media, ...this.data.cabanas.goncalves.categoria_luxo].forEach(cabana => {
            const isLuxury = cabana.preco_noite >= 1000;
            html += `
                <div class="card ${isLuxury ? 'luxury-cabin' : 'regular-cabin'}">
                    <h4>${cabana.nome} ${isLuxury ? '✨' : ''}</h4>
                    <div class="card-meta">💰 R$ ${cabana.preco_noite.toLocaleString()}/noite</div>
                    <p>${cabana.descricao}</p>
                    <div class="card-tags">
                        ${cabana.amenidades.map(amenidade => `<span class="tag">${amenidade}</span>`).join('')}
                    </div>
                    ${cabana.link ? `<a href="${cabana.link}" target="_blank" style="color: var(--color-primary); text-decoration: none; font-weight: 500; margin-top: 1rem; display: inline-block;">🔗 Ver mais detalhes</a>` : ''}
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    renderRestaurants() {
        const container = document.getElementById('restaurants-container');
        if (!container) return;

        let html = '';

        // Monte Verde
        html += '<h4 style="color: var(--color-primary); margin-bottom: 1rem; font-size: 1.4rem;">🏔️ Monte Verde</h4>';
        html += '<div class="cards-grid">';

        this.data.restaurantes.monte_verde.forEach(restaurante => {
            html += `
                <div class="card">
                    <h4>${restaurante.nome} ${restaurante.romantico ? '💕' : ''}</h4>
                    <div class="card-meta">${restaurante.tipo} • ${restaurante.preco} • ${restaurante.ambiente}</div>
                    <p><strong>🎯 Destaque:</strong> ${restaurante.destaque}</p>
                    <p><strong>🍽️ Especialidade:</strong> ${restaurante.especialidade}</p>
                    ${restaurante.romantico ? '<div class="tag" style="background: var(--color-accent); margin-top: 0.5rem;">💕 Romântico</div>' : ''}
                </div>
            `;
        });

        html += '</div>';

        // Gonçalves
        html += '<h4 style="color: var(--color-primary); margin: 2rem 0 1rem 0; font-size: 1.4rem;">🏞️ Gonçalves</h4>';
        html += '<div class="cards-grid">';

        this.data.restaurantes.goncalves.forEach(restaurante => {
            html += `
                <div class="card">
                    <h4>${restaurante.nome} ${restaurante.romantico ? '💕' : ''}</h4>
                    <div class="card-meta">${restaurante.tipo} • ${restaurante.preco} • ${restaurante.ambiente}</div>
                    <p><strong>🎯 Destaque:</strong> ${restaurante.destaque}</p>
                    <p><strong>🍽️ Especialidade:</strong> ${restaurante.especialidade}</p>
                    ${restaurante.romantico ? '<div class="tag" style="background: var(--color-accent); margin-top: 0.5rem;">💕 Romântico</div>' : ''}
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    renderActivities() {
        const container = document.getElementById('activities-container');
        if (!container) return;

        let filteredActivities = this.data.atividades;

        // Apply filter
        if (this.currentFilter !== 'all') {
            if (this.currentFilter === 'romantic') {
                filteredActivities = this.data.atividades.filter(atividade => atividade.romantico);
            } else {
                filteredActivities = this.data.atividades.filter(atividade => atividade.tipo === this.currentFilter);
            }
        }

        const typeIcons = {
            'aventura': '🧗',
            'natureza': '🌿',
            'gastronomia': '🍽️',
            'educativa': '🎓',
            'diversao': '🎯',
            'contemplacao': '👁️'
        };

        const html = '<div class="cards-grid">' + 
            filteredActivities.map(atividade => `
                <div class="card activity-card" data-type="${atividade.tipo}">
                    <h4>
                        ${typeIcons[atividade.tipo] || '🎯'} ${atividade.nome}
                        ${atividade.romantico ? ' 💕' : ''}
                    </h4>
                    <div class="card-meta">
                        💰 R$ ${atividade.preco} pp • ⏱️ ${atividade.duracao} • 📊 ${atividade.dificuldade}
                    </div>
                    <p>${atividade.descricao}</p>
                    <div class="card-tags">
                        <span class="tag">${atividade.tipo.charAt(0).toUpperCase() + atividade.tipo.slice(1)}</span>
                        ${atividade.romantico ? '<span class="tag" style="background: var(--color-accent);">Romântico</span>' : ''}
                        <span class="tag">${atividade.dificuldade}</span>
                    </div>
                </div>
            `).join('') + '</div>';

        container.innerHTML = html;
    }

    renderCostChart() {
        const ctx = document.getElementById('costChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (window.costChartInstance) {
            window.costChartInstance.destroy();
        }

        const data = {
            labels: ['Transporte', 'Hospedagem', 'Alimentação', 'Atividades'],
            datasets: [{
                data: [2990, 2250, 1680, 1100], // Valores médios
                backgroundColor: [
                    '#2d7d32',
                    '#8bc34a', 
                    '#ff8a65',
                    '#4fc3f7'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        };

        const config = {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${context.label}: R$ ${value.toLocaleString()} (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        };

        try {
            window.costChartInstance = new Chart(ctx, config);
        } catch (error) {
            console.error('Erro ao criar o gráfico:', error);
        }
    }

    // Utility methods
    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    try {
        new TravelDashboard();
        console.log('Dashboard inicializado com sucesso!');
    } catch (error) {
        console.error('Erro ao inicializar o dashboard:', error);
    }
});

// Additional utilities for enhanced user experience
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for chart
    const chartContainer = document.querySelector('.cost-chart-container');
    if (chartContainer) {
        chartContainer.style.minHeight = '400px';
    }

    // Add print functionality
    const printButton = document.querySelector('.cta-btn.primary');
    if (printButton) {
        printButton.addEventListener('click', () => {
            // Show all tab contents for printing
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => {
                content.style.display = 'block';
                content.classList.add('active');
            });

            // Trigger print
            window.print();

            // Restore original state after printing
            setTimeout(() => {
                tabContents.forEach((content, index) => {
                    if (index !== 0) {
                        content.style.display = 'none';
                        content.classList.remove('active');
                    }
                });
                document.querySelector('.tab-content').classList.add('active');
            }, 1000);
        });
    }
});