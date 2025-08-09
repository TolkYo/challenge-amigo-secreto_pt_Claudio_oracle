let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();
    
    if (nome === '') {
        alert('Digite um nome!');
        return;
    }
    
    if (amigos.includes(nome)) {
        alert('Este nome já foi adicionado!');
        input.value = '';
        return;
    }
    
    amigos.push(nome);
    input.value = '';
    
    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length < 3) {
        alert('Precisa de pelo menos 3 amigos!');
        return;
    }
    
    let sorteados = [...amigos];
    
    do {
        for (let i = sorteados.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [sorteados[i], sorteados[j]] = [sorteados[j], sorteados[i]];
        }
    } while (temAutoSorteio(amigos, sorteados));
    
    mostrarResultado(sorteados);
}

function temAutoSorteio(originais, sorteados) {
    for (let i = 0; i < originais.length; i++) {
        if (originais[i] === sorteados[i]) {
            return true;
        }
    }
    return false;
}

function mostrarResultado(sorteados) {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = `${amigos[i]} -> ${sorteados[i]}`;
        resultado.appendChild(li);
    }
}

document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});