import React from 'react';

export function Footer() {
  return (
    <footer className="text-white text-sm text-center py-4 px-6" style={{ backgroundColor: "rgb(0, 44, 62)"}}>
    <p>© {new Date().getFullYear()} Butų nuomos paslaugos</p>
    <p className="text-xs opacity-80 mt-1">
        Visos teisės saugomos · Kopijavimas be sutikimo draudžiamas
    </p>
    </footer>
  );
}
