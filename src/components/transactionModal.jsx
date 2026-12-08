
import { useState } from "react";
import "./TransactionModal.css";
import {
  formatCurrencyInput,
  parseCurrency
} from "../utils/formatCurrency";

function TransactionModal({ onClose }) {
  const [type, setType] = useState("despesa");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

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

  // Formata a data automaticamente em DD/MM/AAAA
  function handleDateChange(event) {
    let value = event.target.value.replace(/\D/g, "");

    value = value.slice(0, 8);

    if (value.length > 4) {
      value = value.replace(
        /^(\d{2})(\d{2})(\d{0,4})$/,
        "$1/$2/$3"
      );
    } else if (value.length > 2) {
      value = value.replace(
        /^(\d{2})(\d{0,2})$/,
        "$1/$2"
      );
    }

    setDate(value);
  }

  // Verifica se a data existe no calendário
  function isValidDate(value) {
    const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (!match) return false;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const parsedDate = new Date(year, month - 1, day);

    return (
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === month - 1 &&
      parsedDate.getDate() === day
    );
  }

  function handleTypeChange(newType) {
    setType(newType);
    setCategory("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!description.trim()) {
      setError("Informe a descrição da movimentação.");
      return;
    }

    
  const numericAmount = parseCurrency(amount);

    if (!amount || numericAmount <= 0) {
      setError("Informe um valor maior que zero.");
      return;
    }

    if (!category) {
      setError("Selecione uma categoria.");
      return;
    }

    if (!isValidDate(date)) {
      setError("Informe uma data válida no formato DD/MM/AAAA.");
      return;
    }

    setError("");

    const [day, month, year] = date.split("/");

    const movimentacao = {
      type,
      description: description.trim(),
      amount: numericAmount,
      category,
      date: `${year}-${month}-${day}`,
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

          
          <div className="form-group">
            <label htmlFor="amount">Valor</label>

            <div className="amount-input">
              <span>R$</span>

              <input
                id="amount"
                type="text"
                placeholder="0,00"
                value={amount}
                onChange={(event) =>
                  setAmount(formatCurrencyInput(event.target.value))
                }
                inputMode="numeric"
              />
            </div>
          </div>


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

          {/* Data no formato brasileiro */}
          <div className="form-group">
            <label htmlFor="date">Data</label>

            <input
              id="date"
              type="text"
              placeholder="DD/MM/AAAA"
              value={date}
              onChange={handleDateChange}
              inputMode="numeric"
              maxLength={10}
            />
          </div>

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

          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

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
