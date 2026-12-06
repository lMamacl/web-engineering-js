import { useState, type FormEvent } from 'react';
import { StudentKlasa, parsujWiek } from './student_klasa';

type Props = {
  onDodaj: (nowyStudent: StudentKlasa) => void;
  onAnuluj: () => void;
};

export function DodajFormularzStudenta({ onDodaj, onAnuluj }: Props) {
  const [imie, setImie] = useState('');
  const [nazwisko, setNazwisko] = useState('');
  const [wiek, setWiek] = useState('');
  const [blad, setBlad] = useState('');

  function zarzadzajDodawaniem(e: FormEvent) {
    e.preventDefault();
    setBlad('');


    try {
      const nowyStudent = StudentKlasa.stworzNowegoStudenta(
        imie,
        nazwisko,
        parsujWiek(wiek)
      );
      onDodaj(nowyStudent);
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.');
    }
  }

  return (
    <form onSubmit={zarzadzajDodawaniem}>
      <h2>Dodaj studenta</h2>

      {blad && <p className="blad">{blad}</p>}

      <div>
        <label>
          Imię:
          <input value={imie} onChange={(e) => setImie(e.target.value)} />
        </label>
      </div>

      <div>
        <label>
          Nazwisko:
          <input value={nazwisko} onChange={(e) => setNazwisko(e.target.value)} />
        </label>
      </div>

      <div>
        <label>
          Wiek:
          <input type="number" value={wiek} onChange={(e) => setWiek(e.target.value)} />
        </label>
      </div>

      <div>
      </div>
       <div>
        <button type="submit">Dodaj</button>
        <button type="button" onClick={onAnuluj}>
          Anuluj
        </button>
      </div>
    </form>
  );
}

export default DodajFormularzStudenta;