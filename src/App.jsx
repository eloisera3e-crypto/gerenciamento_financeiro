
import { useState } from "react";
import "./App.css";
import TransactionModal from "./components/transactionModal";

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  // Armazena as movimentações cadastradas
  const [movimentacoes, setMovimentacoes] = useState([]);

  // Recebe uma nova movimentação e adiciona à lista
  function handleSave(newMovement) {
    const movementWithId = {
      ...newMovement,
      id: Date.now()
    };

    setMovimentacoes((previousMovements) => [
      ...previousMovements,
      movementWithId
    ]);
  }

  return (
    <main className="app">
      <h1>ElRoal</h1>
      <p>Gerencie suas finanças pessoais de forma inteligente, sem complicações.</p>

      <button id="principal" onClick={() => setModalOpen(true)}>
        Adicionar movimentação
      </button>

      {modalOpen && (
        <TransactionModal
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      <section className="transactions">
        <h2>Movimentações cadastradas</h2>

        {movimentacoes.length === 0 ? (
          <p>Nenhuma movimentação cadastrada.</p>
        ) : (
          movimentacoes.map((movimentacao) => (
            <div className="transaction-item" key={movimentacao.id}>
              <div>
                <strong>{movimentacao.description}</strong>
                <p>
                  {movimentacao.category} • {movimentacao.date}
                </p>
              </div>

              <strong>
                {movimentacao.type === "receita" ? "+" : "-"}
                {" "}
                {movimentacao.amount.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })}
              </strong>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default App;