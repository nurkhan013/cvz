// Какая нота → какой файл играть (48 = самая левая клавиша, 83 = самая правая)
const CUSTOM_SOUNDS = {
  83: '/sounds/troll-scream.mp3',
};

const players = {};

export function playCustomSound(midi) {
  const url = CUSTOM_SOUNDS[midi];
  if (!url) return false; // для этой клавиши своего звука нет

  players[midi] ??= new Audio(url); // создаём плеер один раз
  players[midi].currentTime = 0; // начать с начала
  players[midi].play().catch((error) => console.error('Не удалось воспроизвести звук', error));
  return true;
}
