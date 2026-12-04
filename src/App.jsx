
import { useState } from "react";
import "./App.css";

import TransactionModal from "./components/transactionModal";

function App() {

  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="app">

      <h1>Elroal</h1>

      <p>Gerencie suas finanças pessoais.</p>

      <button onClick={() => setModalOpen(true)}>
        Adicionar movimentação
      </button>

      {modalOpen && (
        <TransactionModal
          onClose={() => setModalOpen(false)}
        />
      )}

    </main>
  );
}

export default App;
