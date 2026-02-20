// AI-bruk: ChatGPT er brukt som støtte (struktur, forslag til kode og feilsøking) i dette prosjektet.

import { useState } from "react"; // Hook for å lagre og oppdatere tilstand i komponenten
import "./App.css"; // Importerer lokal styling for appen
import AddForm from "./components/AddForm"; // Komponent for å legge til nye varer
import ShoppingList from "./components/ShoppingList"; // Komponent for å vise liste med varer

export default function App() {
  // Lagrer en liste med varer i state
  const [items, setItems] = useState([
    // Hvert objekt representerer én vare
    { id: 1, name: "Brød", quantity: 4, bought: false },
    { id: 2, name: "Stearinlys", quantity: 2, bought: true },
  ]);

  function addItem(name, quantity) {
    // Lager et nytt vare-objekt
    const newItem = {
      id: Date.now(), // Lager en id basert på tidspunkt
      name, // Setter navn fra argumentet
      quantity, // Setter antall fra argumentet
      bought: false, // Setter standardverdi for kjøpt-status
    };

    // Oppdaterer items ved å legge ny vare først i listen
    setItems((prev) => [newItem, ...prev]);
  }

  function toggleBought(id) {
    // Oppdaterer items ved å toggl'e bought på varen med matchende id
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  function updateQuantity(id, newQuantity) {
    // Avbryter hvis ny verdi er mindre enn 1
    if (newQuantity < 1) return;

    // Oppdaterer quantity på varen med matchende id
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  }

  return (
    // Hovedområde for innhold
    <main className="app">
      {/* Seksjon som inneholder hele handleliste-visningen */}
      <section className="card" aria-label="Handleliste">
        {/* Header for tittel */}
        <header>
          <h1>Handleliste</h1>
        </header>

        {/* Sender funksjonen addItem ned som prop */}
        <AddForm onAddItem={addItem} />

        {/* Sender liste og callback-funksjoner ned som props */}
        <ShoppingList
          items={items}
          onToggleBought={toggleBought}
          onUpdateQuantity={updateQuantity}
        />
      </section>
    </main>
  );
}