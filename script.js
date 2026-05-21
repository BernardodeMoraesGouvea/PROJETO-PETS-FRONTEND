const API_URL = "http://localhost:3000/pets";

async function listarpets() {
    
    const res = await fetch(API_URL)
    const pets = await res.json();

    const tabela = document.getElementById("tabelaPets");
    tabela.innerHTML = "";

    pets.forEach(pets =>{

        tabela.innerHTML += `

        <tr>
            <td>${pets.id}</td>
            <td>${pets.nome_pet}</td>
            <td>${pets.tipo_pet}</td>
            <td>${pets.nome_dono}</td>
            <td>${pets.telefone}</td>

            <td>
            <button onclick="abrirEditar(${pets.id}, '${pets.nome_pet}' ,'${pets.tipo_pet}', '${pets.nome_dono}', '${pets.telefone}')">Editar</button>
            <button onclick="excluirpets(${pets.id})">Excluir</button>
            </td>
        </tr>`;

    });
}

function abrirModalAdicionar () {
    document.getElementById("modalAdicionar").style.display = "flex";
}
function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}


async function adicionarPet() {
    
    const nome_pet = document.getElementById("nome_petAdd").value;
    const tipo_pet = document.getElementById("tipo_petAdd").value;
    const nome_dono = document.getElementById("nome_donoAdd").value;
    const telefone = document.getElementById("telefoneAdd").value;

    await fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({nome_pet, tipo_pet, nome_dono, telefone})
    });

    fecharModal("modalAdicionar");
    listarpets();
}

listarpets()

function abrirEditar(id, nome_pet, tipo_pet, nome_dono, telefone) {
    document.getElementById("idEdit").value = id;
    document.getElementById("nome_petEdit").value = nome_pet;
    document.getElementById("tipo_petEdit").value = tipo_pet;
    document.getElementById("nome_donoEdit").value = nome_dono;
    document.getElementById("telefoneEdit").value = telefone;
    document.getElementById("modalEditar").style.display = "flex";

}

async function editarPet() {

    const id = document.getElementById("idEdit").value;
    const nome_pet = document.getElementById("nome_petEdit").value;
    const tipo_pet = document.getElementById("tipo_petEdit").value;
    const nome_dono= document.getElementById("nome_donoEdit").value;
    const telefone = document.getElementById("telefoneEdit").value;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({nome_pet, tipo_pet, nome_dono, telefone})

    
});

fecharModal("modalEditar");
listarpets();

}

async function excluirpets(id) {
    if (!confirm("Deseja excluir este Pet?")) return;

    await fetch(`${API_URL}/${id}`,{
        method: "DELETE"
    });
    listarpets();
}