export function Header({ landing = false }: { landing?: boolean }) {
  return (
    <header class="site-header">
      <a class="brand" href="/" aria-label="Andromeda home">
        <img src="/logo.svg" alt="" width="28" height="28" />
        <span>Andromeda</span>
      </a>
      {!landing && (
        <nav aria-label="Main navigation">
          <a href="/docs">Docs</a>
          <a href="https://github.com/tryandromeda/andromeda">GitHub</a>
          <a href="https://discord.gg/tgjAnX2Ny3">Discord</a>
        </nav>
      )}
    </header>
  );
}
