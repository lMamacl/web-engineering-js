import { useState } from 'react';
import { student_klasa } from './student_klasa';
import { DodajFormularzStudenta } from './dodaj_studenta';

import type { Ocena } from './student_klasa';

const POCZATKOWI_STUDENCI = [
  student_klasa.odtworz(1, 'Jan', 'Kowalski', 21, [5, 4, 2] as Ocena[]),
  student_klasa.odtworz(2, 'Anna', 'Nowak', 20, [4.5, 5, 3] as Ocena[]),
  student_klasa.odtworz(3, 'Piotr', 'Wiśniewski', 23, [2, 3.5, 4] as Ocena[]),
  student_klasa.odtworz(4, 'Maria', 'Wójcik', 19, [5, 4.5] as Ocena[]),
  student_klasa.odtworz(5, 'Tomasz', 'Kamiński', 22, [3, 2, 4.5] as Ocena[]),
];

function Student() {
  const tytulListy = 'Lista wszystkich studentów';
  const [studenci, setStudenci] = useState<student_klasa[]>(POCZATKOWI_STUDENCI);
  
  const [czyPokazacDodawanie, setCzyPokazacDodawanie] = useState<boolean>(false);
  //const [rozwinietyStudent, setRozwinietyStudent] = useState<student_klasa | null>(null);
  //const [edytowanyStudent, setEdytowanyStudent] = useState<student_klasa | null>(null);

  /* MOŻNA BYŁO UŻYĆ student_klasa ale wtedy musimy, importować klasę do formularza, zakłądam że kod ma być czysty jeżeli bym to robił,
 na serwerze to walidacja była by po stronie serwera, więc frontend nie powinnien wogóle wiedzieć co się dzieje w tle.*/
  type DaneStudenta = {
    imie: string;
    nazwisko: string;
    wiek: number;
    oceny?: Ocena[];
  };

  function DodajStudenta(dane: DaneStudenta) {
    const nowyStudent = student_klasa.stworzNowegoStudenta(
      dane.imie,
      dane.nazwisko,
      dane.wiek,
      dane.oceny ?? []
    );

    setStudenci((poprzedni) => [...poprzedni, nowyStudent]);
    setCzyPokazacDodawanie(false);
  }

  function usunStudenta(id: number) {
    setStudenci((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div>
      <h1>{tytulListy}</h1>
      <ul>
        {studenci.map((student) => (
          <li key={student.id}>
            {student.id}. {student.imie} {student.nazwisko} (wiek: {student.wiek}) – 
            Oceny: {student.oceny.length > 0 ? student.oceny.join(', ') : 'Brak ocen'}
            <button onClick={() => usunStudenta(student.id)}>Usuń</button>
          </li>
        ))}
      </ul>
      <button onClick={() => setCzyPokazacDodawanie(true)}>
      + Dodaj studenta
      </button>
      {czyPokazacDodawanie && (
        <DodajFormularzStudenta
          onDodaj={DodajStudenta} 
          onAnuluj={() => setCzyPokazacDodawanie(false)} 
        />
      )}
    </div>
  );
}

export default Student;
