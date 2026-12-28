function gerarIdBase(url) {
    let hash = 0;
    const limpo = String(url || '').trim();
    for (let i = 0; i < limpo.length; i++) {
      hash = ((hash << 5) - hash) + limpo.charCodeAt(i);
      hash |= 0;
    }
    return 'base_' + Math.abs(hash).toString(36);
  }
  
  function obterBasesSalvas() {
    return JSON.parse(localStorage.getItem('bases_salvas')) || [];
  }
  
  function salvarOuAtualizarBase(nome, url) {
    const urlLimpa = String(url || '').trim();
    const id = gerarIdBase(urlLimpa);
    const nomeLimpo = String(nome || '').trim() || `Base (${id.slice(-4)})`;
    let lista = obterBasesSalvas();
  
    const existente = lista.find(b => b.id === id);
    if (existente) {
      existente.nome = nomeLimpo;
      existente.url = urlLimpa;
    } else {
      lista.push({ id, nome: nomeLimpo, url: urlLimpa });
    }
    localStorage.setItem('bases_salvas', JSON.stringify(lista));
    localStorage.setItem('base_ativa_id', id);
    return id;
  }
  
  function removerBaseSalva(idBase) {
    let lista = obterBasesSalvas().filter(b => b.id !== idBase);
    localStorage.setItem('bases_salvas', JSON.stringify(lista));
    if (lista.length > 0) {
      localStorage.setItem('base_ativa_id', lista[0].id);
    } else {
      localStorage.removeItem('base_ativa_id');
    }
  }
  
  function obterBaseAtiva() {
    const lista = obterBasesSalvas();
    if (lista.length === 0) return null;
    const idAtivo = localStorage.getItem('base_ativa_id');
    return lista.find(b => b.id === idAtivo) || lista[0];
  }
  
  const BASE_ATIVA = obterBaseAtiva();
  const API_URL = BASE_ATIVA ? BASE_ATIVA.url : '';
  const CHAVE_DB_CACHE = BASE_ATIVA ? `db_cache_${BASE_ATIVA.id}` : 'db_cache_vazio';
  const CHAVE_FILA_SYNC = BASE_ATIVA ? `fila_sync_${BASE_ATIVA.id}` : 'fila_sync_vazio';
  const CHAVE_USUARIO = BASE_ATIVA ? `usuario_logado_${BASE_ATIVA.id}` : 'usuario_vazio';