
const API = "https://crudcrud.com/api/6b61d2ef5bdc43c793202a9566c8be4d/clientes";

const lista = document.getElementById("listaClientes");
const btn = document.getElementById("btnSalvarCliente");
const inpNome = document.getElementById("cli-nome");
const inpEmail = document.getElementById("cli-email");

// LISTAR//
function listar() {
  lista.innerHTML = "";
  fetch(API)
    .then(r => r.json())
    .then(clientes => {
      clientes.forEach(c => {
        const li = document.createElement("li");
        li.innerHTML = `
          ${c.nome} - ${c.email}
          <button onclick="excluirCliente('${c._id}')">Excluir</button>
        `;
        lista.appendChild(li);
      });
    })
    .catch(() => alert("Falha ao listar"));
}

// CADASTRAR
btn.addEventListener("click", function () {
  const nome = inpNome.value.trim();
  const email = inpEmail.value.trim();
  if (!nome || !email) {
    alert("Preencha nome e e-mail");
    return;
  }

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: nome, email: email })
  })
    .then(r => r.json())
    .then(() => {
      inpNome.value = "";
      inpEmail.value = "";
      listar();
    })
    .catch(() => alert("Falha ao cadastrar"));
});

// EXCLUIR//
function excluirCliente(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => listar())
    .catch(() => alert("Falha ao excluir"));
}

// carrega na abertura //
listar();

// expõe excluit//
window.excluirCliente = excluirCliente;
