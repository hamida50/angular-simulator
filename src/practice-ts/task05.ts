function getAge(birthDate: Date): number {
  const today: Date = new Date();
  let age: number = today.getFullYear() - birthDate.getFullYear();

  const birthdayPassed: boolean =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!birthdayPassed) {
    age--;
  }

  return age;
}

function isAdult(birthDate: Date): boolean {
  return getAge(birthDate) >= 18;
}

const birthDate: Date = new Date(2000, 4, 15);

console.log('Возраст:', getAge(birthDate));
console.log('Совершеннолетие:', isAdult(birthDate));

const isoString: string = new Date().toISOString();
const dateFromIso: Date = new Date(isoString);

console.log('ISO-строка:', isoString);
console.log('Снова дата:', dateFromIso);

export {};
