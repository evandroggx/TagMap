(function () {
    // 1. Aplica o tema salvo imediatamente antes de desenhar a tela
    const temaSalvo = localStorage.getItem('tagmap_tema') || 'claro';
    if (temaSalvo === 'escuro') {
      document.documentElement.classList.add('dark-mode');
    }
  
    // 2. Injeta o CSS da Barra Fixa, Menu Lateral e Tema Escuro Opcional
    const style = document.createElement('style');
    style.innerHTML = `
      body {
        padding-top: 52px !important;
        margin-top: 12px !important;
        transition: background-color 0.2s, color 0.2s;
      }
      .barra-topo-fixa {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 8500;
        background: #fff;
        padding: 8px 12px;
        border-bottom: 1px solid #ddd;
      }
      .status-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 10px;
        border-radius: 6px;
        font-size: 13px;
        font-weight: bold;
        margin: 0;
        gap: 8px;
      }
      .btn-menu-trigger {
        background: rgba(0, 0, 0, 0.22);
        color: inherit;
        border: 1px solid rgba(255, 255, 255, 0.45);
        padding: 6px 10px;
        border-radius: 5px;
        font-weight: bold;
        font-size: 13px;
        cursor: pointer;
        white-space: nowrap;
      }
      .user-badge {
        background: rgba(255, 255, 255, 0.25);
        padding: 6px 8px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 12px;
        white-space: nowrap;
      }
  
      /* MENU LATERAL (DRAWER) */
      .drawer-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.6); z-index: 9000; display: none;
      }
      .drawer-sidebar {
        position: fixed; top: 0; left: 0; width: 270px; height: 100%;
        background: #fff; z-index: 9001; box-shadow: 3px 0 15px rgba(0, 0, 0, 0.25);
        display: flex; flex-direction: column;
        transform: translateX(-100%); transition: transform 0.22s ease-out;
      }
      .drawer-sidebar.aberto { transform: translateX(0); }
      .drawer-header {
        background: #0066cc; color: #fff; padding: 16px;
        display: flex; justify-content: space-between; align-items: center;
      }
      .drawer-header strong { font-size: 17px; display: block; }
      .drawer-header small { font-size: 12px; opacity: 0.9; display: block; margin-top: 2px; }
      .btn-fechar-drawer {
        background: rgba(255,255,255,0.2); border: none; color: #fff;
        font-size: 18px; font-weight: bold; width: 32px; height: 32px;
        border-radius: 6px; cursor: pointer;
      }
      .drawer-nav {
        flex: 1; padding: 12px; display: flex; flex-direction: column; gap: 8px; overflow-y: auto;
      }
      .drawer-item {
        display: flex; align-items: center; gap: 12px; width: 100%; padding: 13px 14px;
        border: 1px solid #e0e0e0; border-radius: 8px; background: #f8f9fa; color: #222;
        font-size: 15px; font-weight: bold; text-align: left; cursor: pointer;
        text-decoration: none; box-sizing: border-box;
      }
      .drawer-item:hover, .drawer-item:active { background: #e9ecef; }
      .drawer-item.active { background: #0066cc; color: #fff; border-color: #0066cc; }
      .drawer-submenu {
        display: none; flex-direction: column; gap: 6px; padding-left: 16px; margin-top: -2px;
      }
      .drawer-subitem {
        display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px;
        border: 1px solid #d0d7de; border-left: 3px solid #0066cc; border-radius: 6px;
        background: #fff; color: #222; font-size: 14px; font-weight: bold;
        text-decoration: none; box-sizing: border-box;
      }
      .drawer-subitem:hover, .drawer-subitem:active { background: #e9ecef; color: #0066cc; }
      .drawer-subitem.active { background: #0066cc; color: #fff; border-color: #0066cc; }
      .drawer-footer {
        padding: 12px; border-top: 1px solid #eee;
        display: flex; flex-direction: column; gap: 8px;
      }
      .btn-tema-drawer {
        width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 6px;
        background: #f8f9fa; color: #222; font-weight: bold; cursor: pointer; font-size: 14px;
      }
  
      /* ESTILOS DO MODO ESCURO QUANDO ATIVADO PELO USUÁRIO */
      html.dark-mode, html.dark-mode body { background: #121212 !important; color: #e4e6eb !important; }
      html.dark-mode .barra-topo-fixa { background: #1a1a1a !important; border-bottom-color: #333 !important; }
      html.dark-mode .drawer-sidebar, html.dark-mode .drawer-filtros, html.dark-mode .modal-box { background: #1c1c1e !important; color: #e4e6eb !important; }
      html.dark-mode .drawer-footer { border-top-color: #333 !important; }
      html.dark-mode .drawer-item, html.dark-mode .box, html.dark-mode .filtro-grupo, html.dark-mode .rgb-box, html.dark-mode .edit-slot-item, html.dark-mode .slot-card, html.dark-mode .btn-tema-drawer {
        background: #242426 !important; border-color: #3a3a3c !important; color: #e4e6eb !important;
      }
      html.dark-mode .drawer-item:hover, html.dark-mode .drawer-item:active, html.dark-mode .btn-sec, html.dark-mode .btn-acao-filtro {
        background: #323236 !important; border-color: #48484a !important; color: #e4e6eb !important;
      }
      html.dark-mode .drawer-item.active, html.dark-mode .drawer-subitem.active { background: #0066cc !important; border-color: #0066cc !important; color: #fff !important; }
      html.dark-mode .drawer-subitem { background: #1c1c1e !important; border-color: #3a3a3c !important; border-left-color: #3399ff !important; color: #e4e6eb !important; }
      html.dark-mode .info-card { background: #242426 !important; border-color: #3a3a3c !important; color: #e4e6eb !important; }
      html.dark-mode .info-card p, html.dark-mode .slot-card span, html.dark-mode .hierarquia-titulo, html.dark-mode label, html.dark-mode .modal-box h3, html.dark-mode .modal-box p, html.dark-mode .box p, html.dark-mode .passo-lista {
        color: #d1d5db !important;
      }
      html.dark-mode .hierarquia-titulo { border-bottom-color: #3a3a3c !important; }
      html.dark-mode input, html.dark-mode select, html.dark-mode .cabo-lista-drawer, html.dark-mode .lista-sugestoes-custom, html.dark-mode .tabela-preview-wrapper {
        background: #2c2c2e !important; border-color: #48484a !important; color: #ffffff !important;
      }
      html.dark-mode .sugestao-item { border-bottom-color: #3a3a3c !important; }
      html.dark-mode .sugestao-item:hover, html.dark-mode .sugestao-item:active { background: #3a3a3c !important; }
      html.dark-mode .sugestao-item strong, html.dark-mode .box h2 { color: #4da3ff !important; }
      html.dark-mode .sugestao-item small { color: #b0b3b8 !important; }
      html.dark-mode #area-mapa, html.dark-mode #rede-container { background: #121212 !important; }
      html.dark-mode .legenda, html.dark-mode .card-detalhe-tag { background: rgba(30, 30, 32, 0.96) !important; border-color: #48484a !important; color: #e4e6eb !important; }
      html.dark-mode .card-detalhe-header { border-bottom-color: #3a3a3c !important; }
      html.dark-mode .card-detalhe-header strong { color: #4da3ff !important; }
      html.dark-mode th { background: #2c2c2e !important; color: #e4e6eb !important; }
      html.dark-mode th, html.dark-mode td { border-color: #3a3a3c !important; }
    `;
    document.head.appendChild(style);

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
  
  window.atualizarStatusUI = function () {
    const barra = document.getElementById('barra-status');
    const txtRede = document.getElementById('texto-rede');
    const badgeUser = document.getElementById('badge-usuario');
    const btnDrawer = document.getElementById('btn-abrir-drawer');
    if (!barra) return;
  
    const base = (typeof BASE_ATIVA !== 'undefined') ? BASE_ATIVA : null;
    const user = (typeof usuarioLogado !== 'undefined') ? usuarioLogado : null;
    const fila = (typeof filaPendente !== 'undefined') ? filaPendente : [];
    const dadosDb = (typeof db !== 'undefined') ? db : null;
  
    if (!base) {
      barra.style.background = '#6c757d';
      barra.style.color = '#fff';
      txtRede.innerText = 'Nenhuma base conectada';
      if (badgeUser) badgeUser.innerText = '🔒 Aguardando URL';
      if (btnDrawer) btnDrawer.style.display = 'none';
      return;
    }
  
    if (!navigator.onLine) {
      barra.style.background = '#dc3545';
      barra.style.color = '#fff';
      txtRede.innerText = `Offline (${fila.length} pend.)`;
    } else if (fila.length > 0) {
      barra.style.background = '#ffc107';
      barra.style.color = '#000';
      txtRede.innerText = `Sincronizando (${fila.length})...`;
    } else {
      barra.style.background = '#198754';
      barra.style.color = '#fff';
      const titulo = obterTituloTelaAtual();
      const ver = (dadosDb && dadosDb.versaoBase) ? ` • v${dadosDb.versaoBase}` : '';
      txtRede.innerText = `${titulo}${ver}`;
    }
  
    if (user) {
      if (badgeUser) badgeUser.innerText = `👤 ${user.nome}`;
      if (btnDrawer) btnDrawer.style.display = 'inline-block';
      const drawerBase = document.getElementById('drawer-nome-base');
      if (drawerBase) drawerBase.innerText = base.nome;
  
      const temEdicao = !!(user.editaTags || user.editaModelos || user.editaCabos || user.adminUsuarios || user.importExport);
      const navEd = document.getElementById('nav-edicao');
      if (navEd) navEd.style.display = temEdicao ? 'flex' : 'none';
  
      const btnAtalhoTag = document.getElementById('btn-atalho-editar-tag');
      if (btnAtalhoTag) btnAtalhoTag.style.display = user.editaTags ? 'inline-block' : 'none';
  
      const bTags = document.getElementById('menu-btn-tags');
      const bMod = document.getElementById('menu-btn-modelos');
      const bCab = document.getElementById('menu-btn-cabos');
      const bUsr = document.getElementById('menu-btn-usuarios');
      const bImp = document.getElementById('menu-btn-import');
      if (bTags) bTags.style.display = user.editaTags ? 'flex' : 'none';
      if (bMod) bMod.style.display = user.editaModelos ? 'flex' : 'none';
      if (bCab) bCab.style.display = user.editaCabos ? 'flex' : 'none';
      if (bUsr) bUsr.style.display = user.adminUsuarios ? 'flex' : 'none';
      if (bImp) bImp.style.display = user.importExport ? 'flex' : 'none';
  
      const pNome = document.getElementById('perfil-nome');
      if (pNome) {
        pNome.innerText = user.nome;
        document.getElementById('perfil-base').innerText = base.nome;
        document.getElementById('perfil-login').innerText = user.usuario;
        const niveis = ['Consulta'];
        if (user.editaTags) niveis.push('TAGs');
        if (user.editaModelos) niveis.push('Modelos');
        if (user.editaCabos) niveis.push('Cabos');
        if (user.adminUsuarios) niveis.push('Usuários');
        if (user.importExport) niveis.push('Excel');
        document.getElementById('perfil-nivel').innerText = niveis.join(' • ');
      }
    } else {
      if (badgeUser) badgeUser.innerText = `🔒 ${base.nome}`;
      if (btnDrawer) btnDrawer.style.display = 'none';
    }
  };
  
  // Verificador leve da célula B2 (VersaoBase) a cada 20 segundos
  document.addEventListener('DOMContentLoaded', () => {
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
        // Ignora oscilação momentânea de rede em segundo plano
      }
    }, 20000);
  });