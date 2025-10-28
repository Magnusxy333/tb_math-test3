
        // Dados das empresas
        let empresas = {
            A: { inicial: 5000, crescimento: 800, nome: "Empresa A - Tech Solutions", descricao: "Crescimento constante e previsível" },
            B: { inicial: 3000, crescimento: 1200, nome: "Empresa B - Indústria Progresso", descricao: "Alto crescimento após investimentos" },
            C: { inicial: 4000, crescimento: 600, nome: "Empresa C - Comércio Express", descricao: "Crescimento moderado e estável" }
        };

        // Funções afins para cada empresa
        function empresaA(x) {
            return empresas.A.inicial + empresas.A.crescimento * x;
        }

        function empresaB(x) {
            return empresas.B.inicial + empresas.B.crescimento * x;
        }

        function empresaC(x) {
            return empresas.C.inicial + empresas.C.crescimento * x;
        }

        let chart;

        // Função para alternar modo de edição
        function toggleEdit(empresa) {
            const form = document.getElementById(`${empresa}-form`);
            const isVisible = form.style.display === 'block';
            
            // Esconder todos os formulários primeiro
            document.querySelectorAll('.edit-form').forEach(form => {
                form.style.display = 'none';
            });
            
            // Mostrar/ocultar o formulário específico
            form.style.display = isVisible ? 'none' : 'block';
        }

        // Função para salvar alterações
        function saveEmpresa(letra) {
            const empresa = empresas[letra];
            
            // Obter valores dos inputs
            empresa.nome = document.getElementById(`empresa${letra}-input-nome`).value;
            empresa.inicial = parseFloat(document.getElementById(`empresa${letra}-input-inicial`).value);
            empresa.crescimento = parseFloat(document.getElementById(`empresa${letra}-input-crescimento`).value);
            empresa.descricao = document.getElementById(`empresa${letra}-input-descricao`).value;
            
            // Atualizar a exibição
            document.getElementById(`empresa${letra}-nome`).textContent = empresa.nome;
            document.getElementById(`empresa${letra}-funcao`).textContent = `f(x) = ${empresa.inicial} + ${empresa.crescimento}x`;
            document.getElementById(`empresa${letra}-inicial`).textContent = empresa.inicial.toLocaleString('pt-BR', {minimumFractionDigits: 2});
            document.getElementById(`empresa${letra}-crescimento`).textContent = empresa.crescimento.toLocaleString('pt-BR', {minimumFractionDigits: 2});
            document.getElementById(`empresa${letra}-descricao`).textContent = empresa.descricao;
            
            // Fechar o formulário
            toggleEdit(`empresa${letra}`);
            
            // Atualizar o gráfico
            updateChart();
            
            // Feedback visual
            alert(`Empresa ${letra} atualizada com sucesso!`);
        }

        function updateChart() {
            const periodo = parseInt(document.getElementById('periodo').value) || 12;
            const labels = [];
            const dataA = [];
            const dataB = [];
            const dataC = [];

            // Gerar dados para o período selecionado
            for (let x = 0; x <= periodo; x++) {
                labels.push(`Mês ${x}`);
                dataA.push(empresaA(x));
                dataB.push(empresaB(x));
                dataC.push(empresaC(x));
            }

            // Configuração do gráfico
            const ctx = document.getElementById('rendimentoChart').getContext('2d');
            
            if (chart) {
                chart.destroy();
            }

            chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: empresas.A.nome,
                            data: dataA,
                            borderColor: '#e74c3c',
                            backgroundColor: 'rgba(231, 76, 60, 0.1)',
                            borderWidth: 3,
                            tension: 0.1,
                            fill: true
                        },
                        {
                            label: empresas.B.nome,
                            data: dataB,
                            borderColor: '#2ecc71',
                            backgroundColor: 'rgba(46, 204, 113, 0.1)',
                            borderWidth: 3,
                            tension: 0.1,
                            fill: true
                        },
                        {
                            label: empresas.C.nome,
                            data: dataC,
                            borderColor: '#3498db',
                            backgroundColor: 'rgba(52, 152, 219, 0.1)',
                            borderWidth: 3,
                            tension: 0.1,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Evolução do Rendimento Mensal (R$)',
                            font: {
                                size: 18
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                label: function(context) {
                                    return `${context.dataset.label}: R$ ${context.parsed.y.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'Meses'
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'Rendimento (R$)'
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            ticks: {
                                callback: function(value) {
                                    return 'R$ ' + value.toLocaleString('pt-BR');
                                }
                            }
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'nearest'
                    }
                }
            });
        }

        // Inicializar o gráfico
        document.addEventListener('DOMContentLoaded', updateChart);
