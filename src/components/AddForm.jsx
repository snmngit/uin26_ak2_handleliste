// AI-bruk: ChatGPT er brukt som støtte (struktur, forslag til kode og feilsøking) i dette prosjektet.

import { useState } from "react"; // Hook for å lagre og oppdatere tilstand i komponenten

export default function AddForm({ onAddItem }) {
  // Lagrer tekstverdien i varenavn-feltet
  const [name, setName] = useState("");

  // Lagrer tekstverdien i antall-feltet (input gir verdi som tekst)
  const [quantity, setQuantity] = useState("");

  // Lagrer feilmelding som skal vises til brukeren
  const [error, setError] = useState("");

  function handleSubmit(event) {
    // Hindrer at nettleseren refresher siden ved form-submit
    event.preventDefault();

    // Fjerner mellomrom før/etter i navn
    const trimmedName = name.trim();

    // Sjekker om begge felter mangler
    if (!trimmedName && !quantity) {
      setError("Du må skrive inn både vare og antall.");
      return;
    }

    // Sjekker om varenavn mangler
    if (!trimmedName) {
      setError("Du mangler varenavn.");
      return;
    }

    // Sjekker om antall mangler
    if (!quantity) {
      setError("Du mangler antall.");
      return;
    }

    // Konverterer antall til tall
    const parsedQuantity = Number(quantity);

    // Kaller funksjonen fra App for å legge til vare
    onAddItem(trimmedName, parsedQuantity);

    // Nullstiller inputfeltene
    setName("");
    setQuantity("");

    // Fjerner feilmeldingen
    setError("");
  }

  return (
    // Skjema som bruker handleSubmit når det sendes inn
    <form onSubmit={handleSubmit}>
      {/* Grupperer skjemaelementene */}
      <fieldset>
        {/* Label + input for varenavn */}
        <label>
          Vare
          <input
            type="text" // Tekstinput
            value={name} // Kontrollerer input med state
            onChange={(e) => setName(e.target.value)} // Oppdaterer state når brukeren skriver
            placeholder="Egg.." // Viser eksempeltekst når feltet er tomt
          />
        </label>

        {/* Label + input for antall */}
        <label>
          Antall
          <input
            type="number" // Number-input
            min="1" // Begrensning i nettleseren for minimumsverdi
            value={quantity} // Kontrollerer input med state
            onChange={(e) => setQuantity(e.target.value)} // Oppdaterer state når brukeren skriver
          />
        </label>

        {/* Viser feilmelding hvis error ikke er tom */}
        {error ? <p role="alert">{error}</p> : null}

        {/* Knapp som sender inn skjemaet */}
        <button type="submit">Legg til vare</button>
      </fieldset>
    </form>
  );
}