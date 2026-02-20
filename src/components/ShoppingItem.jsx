// AI-bruk: ChatGPT er brukt som støtte (struktur, forslag til kode og feilsøking) i dette prosjektet.

export default function ShoppingItem({ item, onToggleBought, onUpdateQuantity }) {
  function handleQuantityChange(e) {
    // Leser den nye verdien fra inputfeltet
    const newValue = Number(e.target.value);

    // Kaller callback for å oppdatere antallet på riktig vare
    onUpdateQuantity(item.id, newValue);
  }

  return (
    // Ett listeelement for én vare
    <li className="item">
      {/* Label som gjør at checkbox + tekst kan klikkes sammen */}
      <label className="check">
        <input
          type="checkbox" // Checkbox for kjøpt-status
          checked={item.bought} // Kontrolleres av item.bought
          onChange={() => onToggleBought(item.id)} // Toggler kjøpt-status for denne varen
        />
        <span className={item.bought ? "bought" : ""}>
          {/* Setter klasse hvis varen er kjøpt */}
          {item.name}
          {/* Viser varenavn */}
        </span>
      </label>

      {/* Label for antallsfeltet */}
      <label className="qty">
        <span className="sr-only">Antall</span>
        {/* Skjult tekst for skjermlesere */}
        <input
          type="number" // Number-input for antall
          min="1" // Nettleserbegrensning for minimum
          value={item.quantity} // Kontrolleres av item.quantity
          onChange={handleQuantityChange} // Oppdaterer antall når brukeren endrer feltet
        />
      </label>
    </li>
  );
}