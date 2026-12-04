import { useState, type FormEvent } from 'react';
import { student_klasa, type Ocena } from './student_klasa';

type Props = {
  student: student_klasa;
  onZapisz: (zaktualizowany: student_klasa) => void;
  onAnuluj: () => void;
};

const DOZWOLONE_OCENY: number[] = [2, 2.5, 3, 3.5, 4, 4.5, 5];

export function EdytujStudenta({ student, onZapisz, onAnuluj }: Props) {
  const [imie, setImie] = useState(student.imie);
  const [nazwisko, setNazwisko] = useState(student.nazwisko);
  const [wiek, setWiek] = useState(String(student.wiek));
  const [oceny, setOceny] = useState<Ocena[]>(student.oceny);

  const [nowaOcena, setNowaOcena] = useState('');
  const [blad, setBlad] = useState('');

  function dodajOcene() {
    setBlad('');
    const wartosc = Number(nowaOcena.trim().replace(',', '.'));
    if (!nowaOcena.trim() || Number.isNaN(wartosc) || !DOZWOLONE_OCENY.includes(wartosc)) {
      setBlad('Ocena musi wynosić: 2, 2.5, 3, 3.5, 4, 4.5 lub 5.');
      return;
    }
    setOceny((prev) => [...prev, wartosc as Ocena]);
    setNowaOcena('');
  }

  function obsluzZapis(e: FormEvent) {
    e.preventDefault();
    setBlad('');
    try {
      const zaktualizowany = student.zaktualizuj({
        imie,
        nazwisko,
        wiek: Number(wiek),
        oceny,
      });
      onZapisz(zaktualizowany);
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Błąd zapisu.');
    }
  }

  return (
    <form onSubmit={obsluzZapis}>
      <h2>Edytuj studenta</h2>
      {blad && <p style={{ color: 'red' }}>{blad}</p>}

      <div>
        <label>Imię: <input value={imie} onChange={(e) => setImie(e.target.value)} /></label>
      </div>
      <div>
        <label>Nazwisko: <input value={nazwisko} onChange={(e) => setNazwisko(e.target.value)} /></label>
      </div>
      <div>
        <label>Wiek: <input type="number" value={wiek} onChange={(e) => setWiek(e.target.value)} /></label>
      </div>
      <div>
        <p>Aktualne oceny: {oceny.length > 0 ? oceny.join(', ') : 'Brak'}</p>
        <input
          value={nowaOcena}
          onChange={(e) => setNowaOcena(e.target.value)}
          placeholder="np. 4.5"
        />
        <button type="button" onClick={dodajOcene}>Dodaj ocenę</button>
      </div>

      <button type="submit">Zapisz</button>
      <button type="button" onClick={onAnuluj}>Anuluj</button>
    </form>
  );
}