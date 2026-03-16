const input = document.querySelector("input");
const botao = document.querySelector("button");
const lista = document.querySelector("ul");

// Adicionar tarefa
botao.addEventListener("click", function() {
    const tarefa = document.createElement("li");
    tarefa.textContent = input.value;
    lista.appendChild(tarefa);
    input.value = "";

    // Marcar tarefa como concluída
    tarefa.addEventListener("click", function() {
        tarefa.classList.toggle("concluida");
    });
});

// Baixar PDF
document.getElementById("exportar").addEventListener("click", function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const tarefas = document.querySelectorAll("li");
    let y = 10;

    tarefas.forEach((tarefa, i) => {
        doc.text(`${i + 1}. ${tarefa.textContent}`, 10, y);
        y += 10;
    });

    doc.save("minha-lista.pdf");
});