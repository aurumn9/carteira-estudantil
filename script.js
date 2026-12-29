
async function carregarAluno() {

    const parametros = new URLSearchParams(window.location.search);
    const id = (parametros.get("id") || "").trim();

    if (!id) {
        mostrarErro("ID do aluno não informado.");
        return;
    }

    try {

        // Busca os dados atualizados, evitando cache antigo
        const resposta = await fetch(
            `alunos.json?v=${Date.now()}`,
            { cache: "no-store" }
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar alunos.json");
        }

        const alunos = await resposta.json();

        if (!Array.isArray(alunos)) {
            throw new Error("Formato inválido do arquivo alunos.json");
        }

        // Localiza o aluno pelo ID
        const aluno = alunos.find(a =>
            String(a.id).trim() === id
        );

        if (!aluno) {
            mostrarErro("Carteira não encontrada.");
            return;
        }

        // Preenche os dados
        document.getElementById("foto").src = aluno.foto || "";
        document.getElementById("nome").textContent = aluno.nome || "";
        document.getElementById("instituicao").textContent = aluno.instituicao || "";
        document.getElementById("curso").textContent = aluno.curso || "";
        document.getElementById("matricula").textContent = aluno.matricula || "";
        document.getElementById("cpf").textContent = aluno.cpf || "";
        document.getElementById("nascimento").textContent = aluno.nascimento || "";
        document.getElementById("validade").textContent = aluno.validade || "";
        document.getElementById("status").textContent = aluno.status || "NÃO INFORMADO";

    } catch (erro) {

        console.error("Erro na validação:", erro);

        mostrarErro("Erro ao carregar os dados. Tente novamente.");

    }
}

function mostrarErro(mensagem) {

    document.body.innerHTML = `
        <div style="
            min-height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            background:#f1f3f8;
            font-family:Arial,sans-serif;
            padding:20px;
            text-align:center;
        ">
            <h1 style="color:#218653;font-size:28px;">
                ${mensagem}
            </h1>
        </div>
    `;

}

carregarAluno();
