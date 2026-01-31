import {initTabs, initBuildSubTabs, initState, initRaces, writeBuildId, initSpecial, renderAll} from './core.js?v=phase7_2_6';
initTabs();
initBuildSubTabs();
initState();
initRaces();
initSpecial();
renderAll();
writeBuildId('phase7.2.6');


document.addEventListener('click', (e) => {
  const btn = e.target.closest('.subtab');
  if(!btn) return;
  if(btn.dataset.subtab === 'special') {
    setTimeout(() => initSpecial(), 0);
  }
});