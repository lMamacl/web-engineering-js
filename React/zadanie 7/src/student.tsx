import { useState } from 'react';
import { student_klasa } from './student_klasa';
import { DodajFormularzStudenta, type DaneStudenta } from './dodaj_studenta';
import { EdytujStudenta } from './edytuj_studenta';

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
  const [rozwinietyId, setRozwinietyId] = useState<number | null>(null);

  const [edytowanyId, setEdytowanyId] = useState<number | null>(null);
  const edytowanyStudent = studenci.find((s) => s.id === edytowanyId) ?? null;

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

  function zapiszEdycje(zaktualizowany: student_klasa) {
    setStudenci((prev) =>
      prev.map((s) => (s.id === zaktualizowany.id ? zaktualizowany : s))
    );
    setEdytowanyId(null);
  }
  
  return (
    <div>
      <h1>{tytulListy}</h1>
      <ul>
        {studenci.map((student) => {
          const czyRozwiniety = rozwinietyId === student.id;

          return (
            <li
              key={student.id}
              onClick={() => setRozwinietyId(czyRozwiniety ? null : student.id)}
              style={{ cursor: 'pointer', marginBottom: '10px' }}
            >
              <strong>{student.imie} {student.nazwisko}</strong>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEdytowanyId(student.id);
                }}
                style={{ marginLeft: '10px' }}
              >
                Edytuj
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  usunStudenta(student.id);
                }}
                style={{ marginLeft: '10px' }}
              >
                Usuń
              </button>

              {czyRozwiniety && (
                <div style={{ paddingLeft: '15px', marginTop: '5px' }}>
                  <p>Wiek: {student.wiek}</p>
                  <p>
                    Oceny:{' '}
                    {student.oceny.length === 0 ? (
                      'Brak ocen'
                    ) : (
                      student.oceny.map((ocena, idx) => (
                        <span
                          key={idx}
                          style={{
                            color: ocena === 2 ? 'red' : 'inherit',
                            fontWeight: ocena === 2 ? 'bold' : 'normal',
                            marginRight: '6px',
                          }}
                        >
                          {ocena.toFixed(1)}
                        </span>
                      ))
                    )}
                  </p>
                </div>
              )}
            </li>
          );
        })}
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
      {edytowanyStudent && (
        <EdytujStudenta
            key={edytowanyStudent.id}
            student={edytowanyStudent}
            onZapisz={zapiszEdycje}
            onAnuluj={() => setEdytowanyId(null)}
          />
      )}
    </div>
  );
}

export default Student;
