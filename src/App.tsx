import * as React from 'react';
import AppAppBar from './components/AppBar.tsx';
import Hero from './components/Hero.tsx';
import Experience from './components/Experience.tsx';
import Projects from './components/Projects.tsx';

export default function App() {
  return (
    <>
      <AppAppBar />
      <section id="home"><Hero /></section>
      <hr className="divider" />
      <section id="experience"><Experience /></section>
      <hr className="divider" />
      <section id="projects"><Projects /></section>
    </>
  );
}
