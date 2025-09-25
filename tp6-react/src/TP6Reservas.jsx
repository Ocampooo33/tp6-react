import React, { useState, useEffect } from "react";
import "./TP6Reservas.css";

export default function TP6Reservas() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [reservas, setReservas] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    fecha: "",
    hora: "",
    personas: 2,
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("reservas")) || [];
    setReservas(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("reservas", JSON.stringify(reservas));
  }, [reservas]);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const agregarReserva = (e) => {
    e.preventDefault();
    setReservas([...reservas, form]);
    setForm({ nombre: "", fecha: "", hora: "", personas: 2 });
    setModalOpen(false);
  };

  const eliminarReserva = (index) => {
    setReservas(reservas.filter((_, i) => i !== index));
  };

  return (
    <div className="tp6-container">
      <header className="tp6-header">
        <button onClick={() => setMenuOpen(!menuOpen)} className="menu-btn">
          ☰
        </button>
        <h1>TP6 - Reservas</h1>
        <button onClick={() => setModalOpen(true)} className="new-btn">
          + Nueva
        </button>
      </header>

      <aside className={`tp6-menu ${menuOpen ? "open" : ""}`}>
        <nav>
          <ul>
            <li><button>Inicio</button></li>
            <li><button>Reservas</button></li>
            <li><button>Configuración</button></li>
          </ul>
        </nav>
      </aside>

      <main className="tp6-main">
        <h2>Listado de Reservas</h2>
        {reservas.length === 0 ? (
          <p>No hay reservas.</p>
        ) : (
          reservas.map((r, i) => (
            <div key={i} className="reserva">
              <span>
                <strong>{r.nombre}</strong> - {r.fecha} {r.hora} ({r.personas} personas)
              </span>
              <button onClick={() => eliminarReserva(i)} className="delete-btn">
                ❌
              </button>
            </div>
          ))
        )}
      </main>

      {modalOpen && (
        <div className="tp6-modal">
          <div className="tp6-modal-content">
            <div className="modal-header">
              <h3>Nueva Reserva</h3>
              <button onClick={() => setModalOpen(false)}>✖</button>
            </div>
            <form onSubmit={agregarReserva} className="modal-form">
              <label>
                Nombre:
                <input type="text" name="nombre" value={form.nombre} onChange={handleInput} required />
              </label>
              <label>
                Fecha:
                <input type="date" name="fecha" value={form.fecha} onChange={handleInput} required />
              </label>
              <label>
                Hora:
                <input type="time" name="hora" value={form.hora} onChange={handleInput} required />
              </label>
              <label>
                Personas:
                <input type="number" name="personas" min="1" value={form.personas} onChange={handleInput} />
              </label>
              <button type="submit">Guardar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
