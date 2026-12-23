/**
 * Shown only while a page's code is still downloading.
 * It stays invisible for the first 250ms, so fast loads never flash a loading screen,
 * and it needs no image download of its own.
 */
const Loader = () => {
  return (
    <div role="status" aria-live="polite" className="sellsync-loader">
      <style>{`
        .sellsync-loader { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
          background: #fff; opacity: 0; animation: sellsync-loader-in 150ms ease-out 250ms forwards; }
        .sellsync-loader__bar { position: fixed; top: 0; left: 0; height: 3px; width: 40%; background: #FF851B;
          animation: sellsync-loader-bar 1.1s ease-in-out infinite; }
        .sellsync-loader__spin { width: 44px; height: 44px; border-radius: 50%; border: 4px solid #DCE5EF; border-bottom-color: #FF851B;
          animation: sellsync-loader-spin 0.9s linear infinite; }
        @keyframes sellsync-loader-in { to { opacity: 1; } }
        @keyframes sellsync-loader-bar { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
        @keyframes sellsync-loader-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .sellsync-loader__bar, .sellsync-loader__spin { animation-duration: 3s; } }
      `}</style>
      <span className="sellsync-loader__bar" aria-hidden />
      <span className="sellsync-loader__spin" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  );
};

export default Loader;
