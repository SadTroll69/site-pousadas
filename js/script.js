
document.addEventListener('DOMContentLoaded', () => {
    const lista = document.getElementById('lista');
    const busca = document.getElementById('busca');
    const estado = document.getElementById('estado');
    const preco = document.getElementById('preco');

    let pousadas = [];

    fetch('data/pousadas.json')
        .then(r => r.json())
        .then(d => { pousadas = d; render(pousadas); });

    function render(data) {
        lista.innerHTML = '';
        data.forEach(p => {
            lista.innerHTML += `
            <div class="card">
                <img src="${p.imagem}">
                <div class="conteudo">
                    <h3>${p.nome}</h3>
                    <p>${p.cidade} - ${p.estado}</p>
                    <p><b>R$ ${p.preco}</b> / diária</p>
                    <a href="details.html?id=${p.id}">Ver detalhes</a>
                </div>
            </div>`;
        });
    }

    function filtrar() {
        let t = busca.value.toLowerCase();
        let est = estado.value;
        let pr = preco.value;

        const filtrado = pousadas.filter(p => {
            return (
                (p.nome.toLowerCase().includes(t) || p.cidade.toLowerCase().includes(t)) &&
                (est ? p.estado === est : true) &&
                (pr ? p.preco <= parseInt(pr) : true)
            );
        });

        render(filtrado);
    }

    busca.oninput = filtrar;
    estado.onchange = filtrar;
    preco.onchange = filtrar;
});
