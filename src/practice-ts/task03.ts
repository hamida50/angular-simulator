enum Day {
  Monday = 1,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

function getDayType(day: Day): string {
  return day === Day.Saturday || day === Day.Sunday ? 'Выходной день' : 'Рабочий день';
}

function getDaysUntilSunday(day: Day): number {
  return Day.Sunday - day;
}

console.log(getDayType(Day.Monday));
console.log(getDaysUntilSunday(Day.Monday));
console.log(getDayType(Day.Sunday));
console.log(getDaysUntilSunday(Day.Sunday));

export {};

