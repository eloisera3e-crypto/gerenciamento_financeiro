
import { useState } from "react";
import "./TransactionModal.css";

function TransactionModal({ onClose }) {
  // Estados dos campos
  const [type, setType] = useState("despesa");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  // Estado para mensagens de validação
  const [error, setError] = useState("");

  // Categorias disponíveis
  const categories = {
    receita: [
      "Salário",
      "Freelance",
      "Investimentos",
      "Vendas",
      "Outros"
    ],
    despesa: [
      "Alimentação",
      "Moradia",
      "Transporte",
      "Saúde",
      "Educação",
      "Lazer",
      "Contas",
      "Outros"
    ]
  };

  // Atualiza o tipo de movimentação
  function handleTypeChange(newType) {
    setType(newType);
    setCategory("");
  }

  // Validação dos campos
  function handleSubmit(event) {
    event.preventDefault();

    if (!description.trim()) {
      setError("Informe a descrição da movimentação.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("Informe um valor maior que zero.");
      return;
    }

    if (!category) {
      setError("Selecione uma categoria.");
      return;
    }

    if (!date) {
      setError("Informe a data da movimentação.");
      return;
    }

    setError("");

    const movimentacao = {
      type,
      description: description.trim(),
      amount: Number(amount),
      category,
      date,
      notes: notes.trim()
    };

    console.log("Movimentação preenchida:", movimentacao);

    alert("Formulário preenchido com sucesso!");

    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <span className="modal-eyebrow">ELROAL / REGISTRO</span>
            <h2>Nova movimentação</h2>
            <p>Registre suas receitas e despesas.</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            ×
          </button>
        </header>

        <form className="transaction-form" onSubmit={handleSubmit}>
          {/* Tipo */}
          <div className="form-group">
            <label>Tipo de movimentação</label>

            <div className="type-selector">
              <button
                type="button"
                className={`type-option ${
                  type === "receita" ? "active income" : ""
                }`}
                onClick={() => handleTypeChange("receita")}
              >
                <span className="type-indicator">↗</span>
                Receita
              </button>

              <button
                type="button"
                className={`type-option ${
                  type === "despesa" ? "active expense" : ""
                }`}
                onClick={() => handleTypeChange("despesa")}
              >
                <span className="type-indicator">↘</span>
                Despesa
              </button>
            </div>
          </div>

          {/* Descrição */}
          <div className="form-group">
            <label htmlFor="description">Descrição</label>

            <input
              id="description"
              type="text"
              placeholder="Ex.: Salário, alimentação..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={80}
            />
          </div>

          {/* Valor */}
          <div className="form-group">
            <label htmlFor="amount">Valor</label>

            <div className="amount-input">
              <span>R$</span>

              <input
                id="amount"
                type="number"
                placeholder="0,00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                min="0.01"
                step="0.01"
              />
            </div>
          </div>

          {/* Categoria */}
          <div className="form-group">
            <label htmlFor="category">Categoria</label>

            <select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Selecione uma categoria</option>

              {categories[type].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Data */}
          <div className="form-group">
            <label htmlFor="date">Data</label>

            <input
              id="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          {/* Observações */}
          <div className="form-group">
            <label htmlFor="notes">
              Observações <span>(opcional)</span>
            </label>

            <textarea
              id="notes"
              placeholder="Adicione detalhes sobre esta movimentação..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows="3"
              maxLength={300}
            />
          </div>

          {/* Erro */}
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          {/* Ações */}
          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancelar
            </button>

            <button type="submit" className="save-button">
              Salvar movimentação
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionModal;
