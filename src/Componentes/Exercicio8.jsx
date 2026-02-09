function Exercicio8() {

  function verLocal() {
    let analise = {
      id: 1,
      propriedades: {
        nome: "Terra Boa",
        Cidade: "Muriae"
      }
    };

    let info = document.getElementById("info-local");
    info.innerText = `Local: ${analise.propriedades.nome}, ${analise.propriedades.Cidade}`;
  }

  return (
    <div>
      <div style={{ padding: "20px", border: "1px solid #ccc" }}>
        <h2>Relatório</h2>

        <button onClick={verLocal}>
          Ver Local
        </button>

        <div
          id="info-local"
          style={{ marginTop: "10px", fontWeight: "bold" }}
        >
        </div>
      </div>
    </div>
  );
}

export default Exercicio8;
