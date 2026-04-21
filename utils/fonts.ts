import { Epilogue, Homemade_Apple, Newsreader } from 'next/font/google';

export const homeMadeApple = Homemade_Apple({
  weight: ['400'],
  style: ['normal'],
  subsets: ['latin'],
});

export const epilogue = Epilogue({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
});

export const newsreader = Newsreader({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
});
