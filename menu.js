// 3. Injeta a Barra Fixa e a Gaveta Lateral no topo do <body>
  document.addEventListener('DOMContentLoaded', () => {
    const pagAtual = window.location.pathname.split('/').pop() || 'index.html';
    const isTopologia = pagAtual === 'topologia.html';
    const paginasEdicao = ['tags.html', 'modelos.html', 'cabos.html', 'usuarios.html', 'import-export.html'];
    const emEdicao = paginasEdicao.includes(pagAtual);
    const isEscuro = document.documentElement.classList.contains('dark-mode');

    const botaoDireita = isTopologia
      ? `<button type="button" class="btn-menu-trigger" onclick="if(typeof abrirMenuFiltros === 'function') abrirMenuFiltros()">⚙️ Filtros</button>`
      : `<span id="badge-usuario" class="user-badge" onclick="typeof gerenciarSessao === 'function' ? gerenciarSessao() : sairDaConta()">🔒 ...</span>`;

    const layoutGlobalHTML = `
      <div class="barra-topo-fixa">
        <div id="barra-status" class="status-bar" style="background:#e9ecef;">
          <button type="button" id="btn-abrir-drawer" class="btn-menu-trigger" onclick="abrirMenuLateral()">☰ Menu</button>
          <span id="texto-rede" style="flex:1; text-align:center; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Carregando...</span>
          ${botaoDireita}
        </div>
      </div>

      <div id="drawer-overlay" class="drawer-overlay" onclick="fecharMenuLateral()"></div>
      <aside id="drawer-sidebar" class="drawer-sidebar">
        <div class="drawer-header">
          <div>
            <strong>TagMap</strong>
            <small id="drawer-nome-base">Unidade</small>
          </div>
          <button type="button" class="btn-fechar-drawer" onclick="fecharMenuLateral()">✕</button>
        </div>

        <nav class="drawer-nav">
          ${pagAtual === 'index.html'
            ? `<button type="button" class="drawer-item active" id="nav-consultar" onclick="navegarMenuLateral('consultar')"><span>🔍</span> <span>Consultar TAGs</span></button>`
            : `<a href="index.html" class="drawer-item"><span>🔍</span> <span>Consultar TAGs</span></a>`
          }

          <a href="topologia.html" class="drawer-item ${isTopologia ? 'active' : ''}">
            <span>🗺️</span> <span>Topologia</span>
          </a>

          <button type="button" class="drawer-item" id="nav-edicao" onclick="toggleSubmenuEdicao()" style="display:none; justify-content:space-between;">
            <span style="display:flex; align-items:center; gap:12px;"><span>🛠️</span> <span>Edição</span></span>
            <span id="seta-submenu-edicao" style="font-size:12px;">${emEdicao ? '▾' : '▸'}</span>
          </button>

          <div id="submenu-edicao" class="drawer-submenu" style="display:${emEdicao ? 'flex' : 'none'};">
            <a href="tags.html" id="menu-btn-tags" class="drawer-subitem ${pagAtual === 'tags.html' ? 'active' : ''}" style="display:none;"><span>🏷️</span> <span>Gerenciar TAGs</span></a>
            <a href="modelos.html" id="menu-btn-modelos" class="drawer-subitem ${pagAtual === 'modelos.html' ? 'active' : ''}" style="display:none;"><span>🧩</span> <span>Gerenciar Modelos</span></a>
            <a href="cabos.html" id="menu-btn-cabos" class="drawer-subitem ${pagAtual === 'cabos.html' ? 'active' : ''}" style="display:none;"><span>🔌</span> <span>Gerenciar Cabos</span></a>
            <a href="usuarios.html" id="menu-btn-usuarios" class="drawer-subitem ${pagAtual === 'usuarios.html' ? 'active' : ''}" style="display:none;"><span>👥</span> <span>Gerenciar Usuários</span></a>
            <a href="import-export.html" id="menu-btn-import" class="drawer-subitem ${pagAtual === 'import-export.html' ? 'active' : ''}" style="display:none;"><span>📊</span> <span>Import / Export Excel</span></a>
          </div>

          ${pagAtual === 'index.html'
            ? `<button type="button" class="drawer-item" id="nav-perfil" onclick="navegarMenuLateral('perfil')"><span>👤</span> <span>Perfil</span></button>`
            : `<a href="index.html?aba=perfil" class="drawer-item"><span>👤</span> <span>Perfil</span></a>`
          }

          <a href="ajuda.html" class="drawer-item ${pagAtual === 'ajuda.html' ? 'active' : ''}">
            <span>❓</span> <span>Ajuda / Instalar App</span>
          </a>
        </nav>

        <div class="drawer-footer">
          <button type="button" id="btn-alternar-tema" class="btn-tema-drawer" onclick="alternarTemaTagMap()">
            ${isEscuro ? '☀️ Modo Claro' : '🌙 Modo Escuro'}
          </button>
          <button type="button" style="width:100%; padding:10px; border:none; border-radius:6px; background:#dc3545; color:#fff; font-weight:bold; cursor:pointer; font-size:14px;" onclick="fecharMenuLateral(); typeof gerenciarSessao === 'function' ? gerenciarSessao() : sairDaConta();">
            🚪 Sair / Trocar de Base
          </button>
        </div>
      </aside>
    `;

    document.body.insertAdjacentHTML('afterbegin', layoutGlobalHTML);
    if (typeof atualizarStatusUI === 'function') {
      atualizarStatusUI();
    }
  });
})();

window.alternarTemaTagMap = function () {
  const html = document.documentElement;
  const ficouEscuro = html.classList.toggle('dark-mode');
  localStorage.setItem('tagmap_tema', ficouEscuro ? 'escuro' : 'claro');

  const btn = document.getElementById('btn-alternar-tema');
  if (btn) {
    btn.innerText = ficouEscuro ? '☀️ Modo Claro' : '🌙 Modo Escuro';
  }
};

window.abrirMenuLateral = function () {
  if (typeof fecharTodasGavetas === 'function') fecharTodasGavetas();
  document.getElementById('drawer-overlay').style.display = 'block';
  document.getElementById('drawer-sidebar').classList.add('aberto');
};

window.fecharMenuLateral = function () {
  document.getElementById('drawer-overlay').style.display = 'none';
  document.getElementById('drawer-sidebar').classList.remove('aberto');
};

window.toggleSubmenuEdicao = function () {
  const sub = document.getElementById('submenu-edicao');
  const seta = document.getElementById('seta-submenu-edicao');
  const estaFechado = sub.style.display === 'none' || sub.style.display === '';
  sub.style.display = estaFechado ? 'flex' : 'none';
  seta.innerText = estaFechado ? '▾' : '▸';
};

window.obterTituloTelaAtual = function () {
  const pagAtual = window.location.pathname.split('/').pop() || 'index.html';

  if (pagAtual === 'index.html') {
    const telaPerfil = document.getElementById('tela-perfil');
    const telaLogin = document.getElementById('tela-login');
    if (telaPerfil && telaPerfil.style.display !== 'none') return 'Meu Perfil';
    if (telaLogin && telaLogin.style.display !== 'none') return 'Acesso ao Sistema';
    return 'Consultar TAGs';
  }

  const mapaTitulos = {
    'topologia.html': 'Topologia',
    'tags.html': 'Gerenciar TAGs',
    'modelos.html': 'Gerenciar Modelos',
    'cabos.html': 'Gerenciar Cabos',
    'usuarios.html': 'Gerenciar Usuários',
    'import-export.html': 'Import / Export',
    'ajuda.html': 'Ajuda e Manual'
  };

  return mapaTitulos[pagAtual] || 'TagMap';
};

window.forcarTituloNaBarra = function () {
  const txtRede = document.getElementById('texto-rede');
  const drawerBase = document.getElementById('drawer-nome-base');
  const ver = (typeof db !== 'undefined' && db && db.versaoBase) ? ` • v${db.versaoBase}` : '';

  if (drawerBase && typeof BASE_ATIVA !== 'undefined' && BASE_ATIVA) {
    drawerBase.innerText = `${BASE_ATIVA.nome}${ver}`;
  }

  if (!txtRede) return;

  if (typeof BASE_ATIVA === 'undefined' || !BASE_ATIVA) {
    txtRede.innerText = 'Nenhuma base conectada';
    return;
  }

  if (!navigator.onLine) {
    const pend = (typeof filaPendente !== 'undefined') ? filaPendente.length : 0;
    txtRede.innerText = `Offline (${pend} pend.)`;
  } else if (typeof filaPendente !== 'undefined' && filaPendente.length > 0) {
    txtRede.innerText = `Sincronizando (${filaPendente.length})...`;
  } else {
    txtRede.innerText = obterTituloTelaAtual();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.atualizarStatusUI === 'function') {
    const original = window.atualizarStatusUI;
    window.atualizarStatusUI = function () {
      original();
      forcarTituloNaBarra();
    };
  }
  forcarTituloNaBarra();

  // Verificador leve da célula B2 (VersaoBase) a cada 20 segundos
  setInterval(async () => {
    if (typeof API_URL === 'undefined' || !API_URL || !navigator.onLine) return;
    if (typeof filaPendente !== 'undefined' && filaPendente.length > 0) return;
    if (typeof db === 'undefined' || !db) return;

    try {
      const separador = API_URL.includes('?') ? '&' : '?';
      const resp = await fetch(`${API_URL}${separador}acao=versao`);
      const info = await resp.json();

      if (info && info.versaoBase && Number(info.versaoBase) > Number(db.versaoBase || 0)) {
        if (typeof carregarBanco === 'function') carregarBanco();
        else if (typeof sincronizarBase === 'function') sincronizarBase();
        else if (typeof iniciar === 'function') iniciar();
      }
    } catch (e) {
      // Ignora oscilação momentânea de rede
    }
  }, 20000);
});
