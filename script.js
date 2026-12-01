function comprar(produtoSelecionado) {
    const mensagem =`Olá, quero comprar o produto ${produtoSelecionado} `;
     const url = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}