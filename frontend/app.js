const API = '';

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${name}`).classList.remove('hidden');
  document.getElementById(`tab-${name}`).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    if (b.textContent.toLowerCase().includes(name.slice(0, 4))) b.classList.add('active');
  });
  if (name === 'laboratorios') loadLaboratorios();
  if (name === 'alunos') loadAlunos();
  if (name === 'agendamentos') loadAgendamentos();
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.getElementById(id).querySelector('form').reset();
  const hiddenId = document.getElementById(id).querySelector('input[type=hidden]');
  if (hiddenId) hiddenId.value = '';
  const title = document.getElementById(id).querySelector('h3');
  if (title) title.textContent = title.textContent.replace('Editar', 'Novo');
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type}`;
  setTimeout(() => t.classList.add('hidden'), 3000);
}

async function api(path, method = 'GET', body) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API + path, opts);
  if (res.status === 204) return null;
  return res.json();
}

// ── LABORATÓRIOS ──────────────────────────────────────────────────

async function loadLaboratorios() {
  const lista = document.getElementById('lista-laboratorios');
  lista.innerHTML = '<p class="empty-state">Carregando...</p>';
  const labs = await api('/laboratorios');
  if (!labs.length) {
    lista.innerHTML = '<p class="empty-state">Nenhum laboratório cadastrado.</p>';
    return;
  }
  lista.innerHTML = labs.map(l => `
    <div class="card">
      <h3>${l.nome}</h3>
      <div class="meta">
        <span>&#128101; Capacidade: <strong>${l.capacidade} pessoas</strong></span>
        ${l.localizacao ? `<span>&#128205; ${l.localizacao}</span>` : ''}
        <span><span class="badge">ID ${l.id}</span></span>
      </div>
      <div class="card-actions">
        <button class="btn-edit" onclick="editLab(${l.id}, '${esc(l.nome)}', ${l.capacidade}, '${esc(l.localizacao || '')}')">Editar</button>
        <button class="btn-danger" onclick="deleteLab(${l.id})">Excluir</button>
      </div>
    </div>
  `).join('');
}

async function submitLab(e) {
  e.preventDefault();
  const id = document.getElementById('lab-id').value;
  const body = {
    nome: document.getElementById('lab-nome').value,
    capacidade: parseInt(document.getElementById('lab-capacidade').value),
    localizacao: document.getElementById('lab-localizacao').value || null,
  };
  if (id) {
    await api(`/laboratorios/${id}`, 'PUT', body);
    showToast('Laboratório atualizado!');
  } else {
    await api('/laboratorios', 'POST', body);
    showToast('Laboratório cadastrado!');
  }
  closeModal('modal-lab');
  loadLaboratorios();
}

function editLab(id, nome, capacidade, localizacao) {
  document.getElementById('lab-id').value = id;
  document.getElementById('lab-nome').value = nome;
  document.getElementById('lab-capacidade').value = capacidade;
  document.getElementById('lab-localizacao').value = localizacao;
  document.getElementById('modal-lab-title').textContent = 'Editar Laboratório';
  openModal('modal-lab');
}

async function deleteLab(id) {
  if (!confirm('Deseja excluir este laboratório?')) return;
  await api(`/laboratorios/${id}`, 'DELETE');
  showToast('Laboratório removido.', 'error');
  loadLaboratorios();
}

// ── ALUNOS ──────────────────────────────────────────────────────

async function loadAlunos() {
  const lista = document.getElementById('lista-alunos');
  lista.innerHTML = '<p class="empty-state">Carregando...</p>';
  const alunos = await api('/alunos');
  if (!alunos.length) {
    lista.innerHTML = '<p class="empty-state">Nenhum aluno cadastrado.</p>';
    return;
  }
  lista.innerHTML = alunos.map(a => `
    <div class="card">
      <h3>${a.nome}</h3>
      <div class="meta">
        <span>&#9993; ${a.email}</span>
        <span>&#128196; Matrícula: <strong>${a.matricula}</strong></span>
        <span><span class="badge">ID ${a.id}</span></span>
      </div>
      <div class="card-actions">
        <button class="btn-edit" onclick="editAluno(${a.id}, '${esc(a.nome)}', '${esc(a.email)}', '${esc(a.matricula)}')">Editar</button>
        <button class="btn-danger" onclick="deleteAluno(${a.id})">Excluir</button>
      </div>
    </div>
  `).join('');
}

async function submitAluno(e) {
  e.preventDefault();
  const id = document.getElementById('aluno-id').value;
  const body = {
    nome: document.getElementById('aluno-nome').value,
    email: document.getElementById('aluno-email').value,
    matricula: document.getElementById('aluno-matricula').value,
  };
  if (id) {
    await api(`/alunos/${id}`, 'PUT', body);
    showToast('Aluno atualizado!');
  } else {
    await api('/alunos', 'POST', body);
    showToast('Aluno cadastrado!');
  }
  closeModal('modal-aluno');
  loadAlunos();
}

function editAluno(id, nome, email, matricula) {
  document.getElementById('aluno-id').value = id;
  document.getElementById('aluno-nome').value = nome;
  document.getElementById('aluno-email').value = email;
  document.getElementById('aluno-matricula').value = matricula;
  document.getElementById('modal-aluno-title').textContent = 'Editar Aluno';
  openModal('modal-aluno');
}

async function deleteAluno(id) {
  if (!confirm('Deseja excluir este aluno?')) return;
  await api(`/alunos/${id}`, 'DELETE');
  showToast('Aluno removido.', 'error');
  loadAlunos();
}

// ── AGENDAMENTOS ─────────────────────────────────────────────────

async function loadAgendamentos() {
  const lista = document.getElementById('lista-agendamentos');
  lista.innerHTML = '<p class="empty-state">Carregando...</p>';
  const ags = await api('/agendamentos');
  if (!ags.length) {
    lista.innerHTML = '<p class="empty-state">Nenhum agendamento cadastrado.</p>';
    return;
  }
  lista.innerHTML = ags.map(a => {
    const inicio = new Date(a.inicio).toLocaleString('pt-BR');
    const fim = new Date(a.fim).toLocaleString('pt-BR');
    const lab = a.Laboratorio ? a.Laboratorio.nome : `Lab #${a.laboratorio_id}`;
    const aluno = a.Aluno ? a.Aluno.nome : `Aluno #${a.aluno_id}`;
    return `
      <div class="card">
        <h3>${lab}</h3>
        <div class="meta">
          <span>&#127891; ${aluno}</span>
          <span>&#8987; ${inicio} &rarr; ${fim}</span>
          ${a.motivo ? `<span>&#128172; ${a.motivo}</span>` : ''}
          <span><span class="badge">ID ${a.id}</span></span>
        </div>
        <div class="card-actions">
          <button class="btn-danger" onclick="deleteAgendamento(${a.id})">Cancelar</button>
        </div>
      </div>
    `;
  }).join('');
}

async function preencherSelects() {
  const [labs, alunos] = await Promise.all([api('/laboratorios'), api('/alunos')]);
  const selLab = document.getElementById('ag-laboratorio');
  const selAluno = document.getElementById('ag-aluno');
  selLab.innerHTML = labs.map(l => `<option value="${l.id}">${l.nome}</option>`).join('');
  selAluno.innerHTML = alunos.map(a => `<option value="${a.id}">${a.nome} (${a.matricula})</option>`).join('');
}

async function submitAgendamento(e) {
  e.preventDefault();
  const body = {
    laboratorio_id: parseInt(document.getElementById('ag-laboratorio').value),
    aluno_id: parseInt(document.getElementById('ag-aluno').value),
    inicio: new Date(document.getElementById('ag-inicio').value).toISOString(),
    fim: new Date(document.getElementById('ag-fim').value).toISOString(),
    motivo: document.getElementById('ag-motivo').value || null,
  };
  await api('/agendamentos', 'POST', body);
  showToast('Agendamento criado!');
  closeModal('modal-agendamento');
  loadAgendamentos();
}

async function deleteAgendamento(id) {
  if (!confirm('Deseja cancelar este agendamento?')) return;
  await api(`/agendamentos/${id}`, 'DELETE');
  showToast('Agendamento cancelado.', 'error');
  loadAgendamentos();
}

document.getElementById('modal-agendamento')
  .querySelector('button.btn-primary') && null;

document.querySelector('[onclick="openModal(\'modal-agendamento\')"]')
  .addEventListener('click', preencherSelects);

function esc(str) {
  return String(str || '').replace(/'/g, "\\'");
}

loadLaboratorios();
