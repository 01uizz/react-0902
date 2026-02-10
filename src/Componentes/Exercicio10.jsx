function Exercicio10() {
  function realizarCotacao() {
    let valorDigitado = document.getElementById ("input-preco").value;
    let cotacao = {
      fornecedor: "AgroTop Distribuidor",
      valorSugerido: valorDigitado,
      status: "Cotação em análise"
    };

    document.getElementById("res-fornecedor");innetText =
    "Fornecedor: " + cotacao.fornecedor;
    document.getElementById("res-valor").innerText =
    "Preço Cotado: R$" + cotacao.valorSugerido;
    document.getElementById("res-status").innerText = cotacao.status;
    }
  
  return (
<div
style={{
    padding: "20px",
    border: "2px solid #CCc",
    marginTop: "10px",
}}>
  <h2>Cotação e Compras</h2>
   <input type="number" 
   id="input-preco"
   placeholder="Digite o valor da cotação"/>
    <button onClick={realizarCotacao}>Registar Cotação</button>

 <div
 style={{marginTop: "15px", backgroundColor: "#eee", padding: "10px",}}>
    <p id="res-fornecedor"></p>
    <p id="res-valor"></p>
    <p id="res-status"></p>
 </div>
</div>
  )
}

export default Exercicio10