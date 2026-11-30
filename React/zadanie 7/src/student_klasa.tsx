// student_klasa.tsx
export class student_klasa {
  private readonly _imie: string;
  private readonly _nazwisko: string;
  private readonly _wiek: number;
  private readonly _oceny: readonly number[];

  constructor(
    imie: string,
    nazwisko: string,
    wiek: number,
    oceny: number[] = []
  ) {
    const wyczyszczoneImie = imie.trim();
    const wyczyszczoneNazwisko = nazwisko.trim();

    if (!wyczyszczoneImie) {
      throw new Error('Imię nie może być puste.');
    }
    if (!wyczyszczoneNazwisko) {
      throw new Error('Nazwisko nie może być puste.');
    }
    if (!Number.isFinite(wiek) || wiek <= 0) {
      throw new Error('Wiek musi być liczbą większą od 0.');
    }
    if (oceny.some((o) => Number.isNaN(o) || o < 2 || o > 5)) {
      throw new Error('Oceny muszą być w przedziale od 2 do 5.');
    }

    this._imie = wyczyszczoneImie;
    this._nazwisko = wyczyszczoneNazwisko;
    this._wiek = wiek;
    this._oceny = [...oceny];
  }

  get imie(): string { return this._imie; }
  get nazwisko(): string { return this._nazwisko; }
  get wiek(): number { return this._wiek; }
  get oceny(): number[] { return [...this._oceny]; }

  zaktualizuj(zmiany: Partial<{ imie: string; nazwisko: string; wiek: number; oceny: number[] }>): student_klasa {
    return new student_klasa(
      zmiany.imie ?? this._imie,
      zmiany.nazwisko ?? this._nazwisko,
      zmiany.wiek ?? this._wiek,
      zmiany.oceny ?? [...this._oceny]
    );
  }
}