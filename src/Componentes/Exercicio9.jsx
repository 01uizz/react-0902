function Exercicio9() {

  function verificarEstoque() {
    let item = {
      nome: "Produto A",
      quantidade: 5,
    };

    let caixa = document.getElementById("estoque-status");

    if (item.quantidade > 0) {
      caixa.innerText = `Estoque Disponível: ${item.quantidade} unidades`;
      caixa.style.color = "green";
    } else {
      caixa.innerText = "Produto esgotado";
      caixa.style.color = "red";
    }
  }

  return (
    <div
      style={{
        padding: "20px", border: "1px solid #ccc", marginTop: "10px", fontWeight: "bold",}}
    >
      <h2>Relatório</h2>

      <button onClick={verificarEstoque}>Conferir Estoque</button>

      <div
        id="estoque-status"
        style={{ marginTop: "10px", fontWeight: "bold" }}
      >
      </div>
    </div>
  );
}

export default Exercicio9;
