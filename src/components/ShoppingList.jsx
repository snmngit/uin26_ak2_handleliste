// AI-bruk: ChatGPT er brukt som støtte (struktur, forslag til kode og feilsøking) i dette prosjektet.

import ShoppingItem from "./ShoppingItem"; // Importerer komponenten for ett liste-element

export default function ShoppingList({ items, onToggleBought, onUpdateQuantity }) {
  return (
    // Seksjon som inneholder listen
    <section aria-label="Varer i handlelisten">
      {/* Unordered list for å vise varer */}
      <ul className="list">
        {/* Lager et ShoppingItem per element i items */}
        {items.map((item) => (
          <ShoppingItem
            key={item.id} // Unik nøkkel for liste-rendering
            item={item} // Sender vare-objektet ned
            onToggleBought={onToggleBought} // Sender callback for checkbox
            onUpdateQuantity={onUpdateQuantity} // Sender callback for antall
          />
        ))}
      </ul>
    </section>
  );
}