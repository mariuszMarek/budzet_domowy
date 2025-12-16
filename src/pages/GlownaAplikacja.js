import LeftSideBar from "../elements/left_side_bar";
import Naglowek from "../elements/header";
import OstatnieWpisy from "../elements/ostatnie_wpisy";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { APP_ROUTES } from "../config/navigation";

export default function GlownaAplikacja() {
  const NAZWA_LOCAL_STORAGE = "WPISY_TMP";
  const [wpisy, setWpisy] = useState(() => {
    return JSON.parse(localStorage.getItem(NAZWA_LOCAL_STORAGE)) || [];
  });

  const dodajWpis = (nowyWpis) => {
    setWpisy((aktualniePrzechowaneWpisy) => [...aktualniePrzechowaneWpisy, nowyWpis]);
  };
  
  const aktualizujWpis = (idZmiany, nazwaPola, nowaWartosc) => {
    setWpisy((aktualneWpisy) => 
      aktualneWpisy.map((wpis) => 
        (wpis.id_wpisu === idZmiany ? { ...wpis, [nazwaPola]: nowaWartosc } : wpis)
      )
    );
  };

  useEffect(() => {
    localStorage.setItem(NAZWA_LOCAL_STORAGE, JSON.stringify(wpisy));
  }, [wpisy]);

  return (
    <div className='bg-gray-200 min-h-screen w-full grid grid-cols-[auto_1fr_auto] grid-rows-[auto_1fr_auto]'>
      <div className='row-start-1 px-6 bg-gray-100 shadow-md border-b border-gray-200 col-span-3 ml-2 mr-2'>
        <Naglowek />
      </div>
      <div className='flex flex-row col-start-1 row-start-2 m-2 mt-4 w-full'>
        <LeftSideBar routes={APP_ROUTES} />
      </div>

      {/* srodkowy ekran */}
      <div
        className='flex flex-col m-2 mt-4 row-start-2 col-start-2 bg-gray-100 shadow-md p-6 border border-gray-200
        text-gray-600 leading-relaxed'
      >
        <Routes>
          {APP_ROUTES.map((route) => {
             const Component = route.component;
             return (
               <Route 
                 key={route.id}
                 path={`/${route.path}`} 
                 element={
                   // Pass props conditionally based on route ID or just pass all. 
                   // Ideally components should consume Context, but preserving functionality:
                   route.id === 'home' ? <Component tablicaWierszy={wpisy} handlujAktualizacjeWpisu={aktualizujWpis}/> :
                   route.id === 'add_expense' ? <Component handlujDodanieWpisu={dodajWpis} /> :
                   <Component />
                 } 
               />
             );
          })}
        </Routes>
      </div>

      {/* boczne meny */}
      <div className='flex row-start-2 col-start-3 m-2 mt-4 bg-gray-100 border-r border-b border-gray-200 p-4 shadow-md text-gray-700 font-medium transition'>
        <OstatnieWpisy wpisy={wpisy} />
      </div>
      {/* stopak */}
      <div className='ml-2 mr-2 mt-2 row-start-3 col-span-3 flex items-center justify-center bg-gray-100 border border-gray-200 text-sm text-gray-700'></div>
    </div>
  );
}
