document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu mobile (Hambúrguer)
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // 2. Contagem regressiva para a conferência: 06 de fevereiro de 2027 às 08:00
    const dataConferencia = new Date("2027-02-06T08:00:00").getTime();
    const contadorElemento = document.getElementById("contador");

    if (contadorElemento) {
        const atualizarContador = () => {
            const agora = new Date().getTime();
            const distancia = dataConferencia - agora;

            if (distancia < 0) {
                clearInterval(intervalo);
                contadorElemento.innerHTML = "A Conferência já começou!";
                return;
            }

            const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            contadorElemento.innerHTML = `${dias} dias, ${horas}h ${minutos}m ${segundos}s`;
        };

        atualizarContador();
        const intervalo = setInterval(atualizarContador, 1000);
    }

    // 3. Máscara automática para telefone brasileiro (DDD) 99999-9999
    const camposTelefone = document.querySelectorAll('input[type="tel"]');
    camposTelefone.forEach(campo => {
        campo.addEventListener("input", (e) => {
            let valor = e.target.value.replace(/\D/g, "");
            if (valor.length > 11) valor = valor.slice(0, 11);
            if (valor.length > 6) {
                valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
            } else if (valor.length > 2) {
                valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
            } else if (valor.length > 0) {
                valor = `(${valor}`;
            }
            e.target.value = valor;
        });
    });

    // 4. Envio do formulário de inscrição para o Google Sheets (via FormData)
    const formInscricao = document.getElementById("form-inscricao");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");
    const resumoInscricao = document.getElementById("resumo-inscricao");

    // ⬇️ REEMPLAZA ESTO CON TU ENLACE QUE TERMINA EN /exec ⬇️
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby0upHYAl1oMEKXzmAHBrMXoWligoE8xsI5GAF7VHwKAwA3mWXA1iidLDTl6JFV5_fwmA/exec";

    if (formInscricao) {
        formInscricao.addEventListener("submit", (e) => {
            e.preventDefault();

            const btnEnviar = formInscricao.querySelector(".btn-enviar");
            btnEnviar.disabled = true;
            btnEnviar.textContent = "Enviando inscrição...";

            const formData = new FormData();
            formData.append("nome", document.getElementById("nome").value);
            formData.append("sobrenome", document.getElementById("sobrenome").value);
            formData.append("idade", document.getElementById("idade").value);
            formData.append("ala", document.getElementById("ala").value);
            formData.append("genero", document.querySelector('input[name="genero"]:checked').value);
            formData.append("telJovem", document.getElementById("tel-jovem").value);
            formData.append("camiseta", document.getElementById("camiseta").value);
            formData.append("responsavel", document.getElementById("responsavel").value);
            formData.append("telResponsavel", document.getElementById("tel-responsavel").value);
            formData.append("alergiaMed", document.querySelector('input[name="alergia-med"]:checked').value);
            formData.append("qualMed", document.getElementById("qual-med").value);
            formData.append("alergiaComida", document.querySelector('input[name="alergia-comida"]:checked').value);
            formData.append("qualComida", document.getElementById("qual-comida").value);
            formData.append("observacoes", document.getElementById("observacoes").value);

            fetch(SCRIPT_URL, {
                method: "POST",
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                formInscricao.style.display = "none";
                mensagemSucesso.style.display = "block";
                resumoInscricao.innerHTML = `Obrigado, <strong>${formData.get("nome")} ${formData.get("sobrenome")}</strong>! Sua inscrição pela <strong>Ala ${formData.get("ala")}</strong> foi registrada com sucesso. Nos vemos na Conferência de Jovens 2027!`;
            })
            .catch(error => {
                alert("Ocorreu um erro ao enviar: " + error);
                btnEnviar.disabled = false;
                btnEnviar.textContent = "Concluir Inscrição";
            });
        });
    }
});