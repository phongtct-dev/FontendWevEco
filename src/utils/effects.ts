// src/utils/effects.ts
import confetti from 'canvas-confetti';

export const triggerSuccessConfetti = () => {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#2e7d32', '#4caf50', '#81c784'],
    zIndex: 9999, // Đảm bảo hiển thị trên mọi Modal/Paper
  });
};