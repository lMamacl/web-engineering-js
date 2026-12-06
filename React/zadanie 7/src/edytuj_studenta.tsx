import { useState, type FormEvent } from 'react';
import { StudentKlasa, parsujOcene, parsujWiek, type Ocena } from './student_klasa';


type Props = {
  student: StudentKlasa;
  onZapisz: (zaktualizowany: StudentKlasa) => void;
  onAnuluj: () => void;
};

export function EdytujStudenta({ student, onZapisz, onAnuluj }: Props) {
  const [imie, setImie] = useState(student.imie);
  const [nazwisko, setNazwisko] = useState(student.nazwisko);
  const [wiek, setWiek] = useState(String(student.wiek));
  const [oceny, setOceny] = useState<Ocena[]>(student.oceny);

  const [nowaOcena, setNowaOcena] = useState('');
  const [blad, setBlad] = useState('');

  function dodajOcene() {
  setBlad('');
  try {
    const ocena = parsujOcene(nowaOcena);
    setOceny((prev) => [...prev, ocena]);
    setNowaOcena('');
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Niepoprawna ocena.');
    }
  }

  function obsluzZapis(e: FormEvent) {
    e.preventDefault();
    setBlad('');
    try {
      const zaktualizowany = student.zaktualizuj({
        imie,
        nazwisko,
        wiek: parsujWiek(wiek),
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
      {blad && <p className="blad">{blad}</p>}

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
        <p>
          Aktualne oceny:{' '}
          {oceny.length === 0 ? (
            'Brak'
          ) : (
            oceny.map((ocena, idx) => (
              <span
                key={idx}
                className={ocena === 2 ? 'ocena ocena-negatywna' : 'ocena'}
              >
                {ocena.toFixed(1)}
              </span>
            ))
          )}
        </p>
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