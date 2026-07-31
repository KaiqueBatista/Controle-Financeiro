let gastos = [];

const gastosSalvos = localStorage.getItem("gastos");
if (gastosSalvos) {
  try {
    gastos = JSON.parse(gastosSalvos);
    if (!Array.isArray(gastos)) gastos = [];
    gastos = gastos.filter((gasto) => {
      return gasto && typeof gasto.local === "string" && !isNaN(Number(gasto.valor));
    });
  } catch {
    gastos = [];
  }
}

let categorias = [];
const categoriaSalva = localStorage.getItem("categorias");
if (categoriaSalva) {
  try {
    categorias = JSON.parse(categoriaSalva);
    if (!Array.isArray(categorias)) categorias = [];
  } catch {
    categorias = [];
  }
}

// CAPTURA ELEMENTOS DO HTML
const localUso = document.getElementById("local"); 
const valorGasto = document.getElementById("valor"); 
const lista = document.getElementById("lista-gastos"); 
const totalGasto = document.getElementById("total"); 
const categoriaGasto = document.getElementById("categoria"); 
const botao = document.getElementById("botao-adicionar"); 

renderizarLista();

// FUNÇÃO PARA DELETAR UM GASTO
function deletarItem(indice) {
  gastos.splice(indice, 1); // Remove o item do array
  renderizarLista(); // Atualiza a lista na tela
}

// FUNÇÃO PARA EDITAR UM GASTO
function editarItem(indice) {

  // Solicita novo local
  const novoLocal = prompt("Digite o Local do gasto", gastos[indice].local)?.trim();
  if (!novoLocal) return;

  // Solicita novo valor
  const novoValorStr = prompt("Digite o Valor gasto", gastos[indice].valor);
  if (!novoValorStr) return;
  const novoValor = parseFloat(novoValorStr.replace(",", "."));

  if (isNaN(novoValor)) {
    alert("Valor inválido!");
    return;
  }

  // Solicita nova categoria
  const novaCategoriaInput = prompt("Digite a Categoria do gasto", gastos[indice].categoria);
  if (!novaCategoriaInput) return;
  const novaCategoria = novaCategoriaInput.trim().toLowerCase();
  if (novaCategoria === "") return;

  // Adiciona categoria nova se não existir
  if (!categorias.includes(novaCategoria)) {
    categorias.push(novaCategoria);
    localStorage.setItem("categorias", JSON.stringify(categorias));
  }

  // Atualiza o item no array
  gastos[indice] = {
    local: novoLocal,
    valor: novoValor,
    categoria: novaCategoria
  };

  renderizarLista();
}

// FUNÇÃO PARA RENDERIZAR A LISTA NA TELA
function renderizarLista() {

  lista.innerHTML = ""; // Limpa a lista antes de renderizar
  let total = 0; // Soma total dos gastos

  gastos.forEach((gasto, i) => {

    total += gasto.valor; // Soma total

    const li = document.createElement("li");
    // Estrutura: Local em cima, Valor + botões embaixo
    li.innerHTML = `
      <span class="local-gasto"></span>
      <div class="linha-valor-botoes">
        <span class="valor-gasto"></span>
        <button class="editar">Editar</button>
        <button class="excluir">Excluir</button>
      </div>
    `;

    li.querySelector(".local-gasto").textContent = gasto.local;
    li.querySelector(".valor-gasto").textContent = `R$ ${gasto.valor.toFixed(2).replace(".", ",")}`;

    // Adiciona eventos aos botões criados dinamicamente
    const botaoEditar = li.querySelector(".editar");
    botaoEditar.addEventListener("click", () => editarItem(i));

    const botaoExcluir = li.querySelector(".excluir");
    botaoExcluir.addEventListener("click", () => deletarItem(i));

    // Adiciona o item à lista
    lista.appendChild(li);
  });

  // Atualiza o total na tela com 2 casas decimais
  totalGasto.innerText = total.toFixed(2).replace(".", ",");

  // Salva gastos atualizados no localStorage
  localStorage.setItem("gastos", JSON.stringify(gastos));
}

// FUNÇÃO PARA ADICIONAR NOVO GASTO
function adicionarGasto() {

  const local = localUso.value.trim();
  const valor = parseFloat(valorGasto.value.replace(",", "."));
  const categoria = categoriaGasto.value.trim().toLowerCase();

  if (categoria === "") {
    alert("Digite a categoria");
    return;
  }

  if (local === "" || isNaN(valor)) {
    alert("Preencha os campos");
    return;
  }

  if (!categorias.includes(categoria)) {
    categorias.push(categoria);
  }

  // Adiciona ao array de gastos
  gastos.push({ local, valor, categoria });

  // Limpa inputs
  localUso.value = "";
  valorGasto.value = "";
  categoriaGasto.value = "";
  localUso.focus();

  // Salva categorias atualizadas
  localStorage.setItem("categorias", JSON.stringify(categorias));

  renderizarLista(); // Atualiza a lista
}

// EVENTO DO BOTÃO ADICIONAR
botao.addEventListener("click", adicionarGasto);

// Permite adicionar o gasto pressionando Enter nos campos
[localUso, valorGasto, categoriaGasto].forEach((campo) => {
  campo.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
      adicionarGasto();
    }
  });
});
