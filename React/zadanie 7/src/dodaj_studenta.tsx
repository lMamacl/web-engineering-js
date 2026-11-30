import { useState, type FormEvent } from 'react';

type DaneStudenta = {
  imie: string;
  nazwisko: string;
  wiek: number;
  oceny?: number[];
};

type Props = {
  onDodaj: (dane: DaneStudenta) => void;
  onAnuluj: () => void;
};

export function DodajFormularzStudenta({ onDodaj, onAnuluj }: Props) {
  const [imie, setImie] = useState('');
  const [nazwisko, setNazwisko] = useState('');
  const [wiek, setWiek] = useState('');
  const [oceny, setOceny] = useState('');
  const [blad, setBlad] = useState('');

  function zarzadzajDodawaniem(e: FormEvent) {
    e.preventDefault();


    try {
      const sparsowaneOceny =
        oceny.trim() === ''
          ? []
          : oceny.split(',').map((element) => {
              const wartosc = Number(element.trim().replace(',', '.'));
              if (element.trim() === '' || Number.isNaN(wartosc)) {
                throw new Error('Oceny muszą być liczbami oddzielonymi przecinkiem.');
              }
              return wartosc;
            });

      onDodaj({
        imie,
        nazwisko,
        wiek: wiek.trim() === '' ? NaN : Number(wiek),
        oceny: sparsowaneOceny,
      });

      setImie('');
      setNazwisko('');
      setWiek('');
      setOceny('');
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.');
    }
  }

  return (
    <form onSubmit={zarzadzajDodawaniem}>
      <h2>Dodaj studenta</h2>

      {blad && <p style={{ color: 'red' }}>{blad}</p>}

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
        <label>
          Oceny (po przecinku):
          <input
            value={oceny}
            onChange={(e) => setOceny(e.target.value)}
            placeholder="np. 5.0, 4.5, 3"
          />
        </label>
      </div>

      <button type="submit">Dodaj</button>
      <button type="button" onClick={onAnuluj}>
        Anuluj
      </button>
    </form>
  );
}

export default DodajFormularzStudenta;