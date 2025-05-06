import React, { useState } from "react";

function App() {
  const [cliente, setCliente] = useState("");
  const [pedido, setPedido] = useState("");
  const [valor, setValor] = useState("");
  const [pagamento, setPagamento] = useState("");
  const [entregador, setEntregador] = useState("");
  const [pedidos, setPedidos] = useState([]);

  const adicionarPedido = () => {
    if (!cliente || !pedido || !valor) return alert("Preencha todos os campos!");

    const novoPedido = {
      cliente,
      pedido,
      valor,
      pagamento,
      entregador,
    };

    setPedidos([...pedidos, novoPedido]);
    setCliente("");
    setPedido("");
    setValor("");
    setPagamento("");
    setEntregador("");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Controle de Pedidos</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Cliente / Endereço"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          style={{ display: "block", marginBottom: 8, width: 300 }}
        />
        <input
          type="text"
          placeholder="Pedido"
          value={pedido}
          onChange={(e) => setPedido(e.target.value)}
          style={{ display: "block", marginBottom: 8, width: 300 }}
        />
        <input
          type="text"
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          style={{ display: "block", marginBottom: 8, width: 300 }}
        />
        <input
          type="text"
          placeholder="Forma de Pagamento"
          value={pagamento}
          onChange={(e) => setPagamento(e.target.value)}
          style={{ display: "block", marginBottom: 8, width: 300 }}
        />
        <input
          type="text"
          placeholder="Entregador"
          value={entregador}
          onChange={(e) => setEntregador(e.target.value)}
          style={{ display: "block", marginBottom: 8, width: 300 }}
        />
        <button onClick={adicionarPedido}>Salvar Pedido</button>
      </div>

      <h2>Pedidos Recebidos</h2>
      <ul>
        {pedidos.map((p, index) => (
          <li key={index}>
            <strong>{p.cliente}</strong> - {p.pedido} - R${p.valor} - {p.pagamento} - {p.entregador}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
