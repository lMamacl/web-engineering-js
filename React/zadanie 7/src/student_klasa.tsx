export type Ocena = 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;
export const DOZWOLONE_OCENY: readonly Ocena[] = [2, 2.5, 3, 3.5, 4, 4.5, 5];

export class student_klasa {
  private static _licznikId = 1;
  private readonly _id: number;
  private readonly _imie: string;
  private readonly _nazwisko: string;
  private readonly _wiek: number;
   private readonly _oceny: readonly Ocena[];

  private constructor(
    id: number,
    imie: string,
    nazwisko: string,
    wiek: number,
    oceny: Ocena[] = []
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
    if (oceny.some((o) => !DOZWOLONE_OCENY.includes(o))) {
      throw new Error('Oceny muszą wynosić: 2, 2.5, 3, 3.5, 4, 4.5 lub 5.');
    }
    this._id = id;
    this._imie = wyczyszczoneImie;
    this._nazwisko = wyczyszczoneNazwisko;
    this._wiek = wiek;
    this._oceny = Object.freeze([...oceny]);
      
    }


  get id(): number { return this._id; }
  get imie(): string { return this._imie; }
  get nazwisko(): string { return this._nazwisko; }
  get wiek(): number { return this._wiek; }
  get oceny(): Ocena[] { return [...this._oceny]; } 

  public static odtworz(id: number, imie: string, nazwisko: string, wiek: number, oceny: Ocena[] = []): student_klasa {
    if (id >= student_klasa._licznikId) {
      student_klasa._licznikId = id + 1;
    }
    return new student_klasa(id, imie, nazwisko, wiek, oceny);
  }

  public static stworzNowegoStudenta(imie: string, nazwisko: string, wiek: number, oceny: Ocena[] = []): student_klasa {
    return new student_klasa(
      student_klasa._licznikId++,
      imie,
      nazwisko,
      wiek,
      oceny);
  }

  zaktualizuj(zmiany: Partial<{ imie: string; nazwisko: string; wiek: number; oceny: Ocena[] }>): student_klasa {
    return new student_klasa(
      this._id,
      zmiany.imie ?? this._imie,
      zmiany.nazwisko ?? this._nazwisko,
      zmiany.wiek ?? this._wiek,
      zmiany.oceny ?? [...this._oceny]
    );
  }
}