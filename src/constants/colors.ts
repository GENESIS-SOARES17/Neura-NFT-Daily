export const RANDOM_COLORS = [
  { name: 'Cosmic Purple', colors: ['#667eea', '#764ba2'] },
  { name: 'Ocean Blue', colors: ['#2193b0', '#6dd5ed'] },
  { name: 'Sunset Orange', colors: ['#f12711', '#f5af19'] },
  { name: 'Forest Green', colors: ['#134e5e', '#71b280'] },
  { name: 'Cherry Blossom', colors: ['#ff6b6b', '#feca57'] },
  { name: 'Northern Lights', colors: ['#43cea2', '#185a9d'] },
  { name: 'Midnight', colors: ['#232526', '#414345'] },
  { name: 'Neon Dreams', colors: ['#ff00ff', '#00ffff'] },
  { name: 'Golden Hour', colors: ['#f7971e', '#ffd200'] },
  { name: 'Deep Space', colors: ['#000428', '#004e92'] },
  { name: 'Rose Gold', colors: ['#f4c4f3', '#fc67fa'] },
  { name: 'Electric Violet', colors: ['#4776E6', '#8E54E9'] },
];

export function generateRandomGradient(): { name: string; colors: string[] } {
  const randomIndex = Math.floor(Math.random() * RANDOM_COLORS.length);
  return RANDOM_COLORS[randomIndex];
}

export function generateTrulyRandomColors(): { name: string; colors: string[] } {
  const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  return {
    name: 'Random Mix',
    colors: [randomColor(), randomColor()],
  };
}
