// Suppress noisy console warning about missing particles.js (safe: only filters that exact message)
(function(){
  const origWarn = console.warn.bind(console);
  console.warn = function(...args){
    try{
      if(args && args.length && typeof args[0] === 'string' && args[0].includes('Particles.js library not loaded')){
        return; // silence this specific, non-critical warning
      }
    }catch(e){ /* ignore */ }
    return origWarn(...args);
  };
})();
