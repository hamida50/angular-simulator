type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';

function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

console.log(formatText('hello', 'uppercase'));
console.log(formatText('HELLO', 'lowercase'));
console.log(formatText('hELLO', 'capitalize'));
console.log('Пустая строка:', formatText('', 'capitalize'));

export {};
