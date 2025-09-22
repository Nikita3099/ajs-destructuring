import getSpecialAttacks from '../getSpecialAttacks';

const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
  special: [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://icon1',
      description: 'Двойной выстрел наносит двойной урон',
    },
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://icon2',
    },
  ],
};

test('should return attacks with default description', () => {
  expect(getSpecialAttacks(character)).toEqual([
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://icon1',
      description: 'Двойной выстрел наносит двойной урон',
    },
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://icon2',
      description: 'Описание недоступно',
    },
  ]);
});

test('empty special array', () => {
  expect(getSpecialAttacks({ special: [] })).toEqual([]);
});
