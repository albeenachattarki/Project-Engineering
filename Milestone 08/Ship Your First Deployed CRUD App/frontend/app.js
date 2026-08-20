// Set this to the deployed Render URL before publishing the frontend.
const BACKEND_URL = window.BACKEND_URL || 'http://localhost:3000';
const API_URL = `${BACKEND_URL.replace(/\/$/, '')}/bugs`;

const form = document.querySelector('#bug-form');
const formTitle = document.querySelector('#form-title');
const bugId = document.querySelector('#bug-id');
const titleInput = document.querySelector('#title');
const contextInput = document.querySelector('#context');
const solutionInput = document.querySelector('#solution');
const statusInput = document.querySelector('#status');
const submitButton = document.querySelector('#submit-button');
const cancelButton = document.querySelector('#cancel-button');
const formMessage = document.querySelector('#form-message');
const bugList = document.querySelector('#bug-list');
const bugCount = document.querySelector('#bug-count');
const loadingState = document.querySelector('#loading-state');
const emptyState = document.querySelector('#empty-state');
const errorState = document.querySelector('#error-state');

document.querySelector('#refresh-button').addEventListener('click', loadBugs);
form.addEventListener('submit', saveBug);
cancelButton.addEventListener('click', resetForm);

async function request(url, options = {}) {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const message = body.error || Object.values(body.errors || {}).join(' ') || 'The request could not be completed.';
    throw new Error(message);
  }
  return response.status === 204 ? null : response.json();
}

async function loadBugs() {
  showState('loading');
  try {
    const bugs = await request(API_URL);
    renderBugs(bugs);
  } catch (error) {
    showState('error', `${error.message} Check that the backend is running and BACKEND_URL is correct.`);
  }
}

function renderBugs(bugs) {
  loadingState.classList.add('hidden');
  errorState.classList.add('hidden');
  emptyState.classList.toggle('hidden', bugs.length > 0);
  bugList.classList.toggle('hidden', bugs.length === 0);
  bugCount.textContent = bugs.length;
  bugList.innerHTML = bugs.map((bug) => `
    <article class="bug-card ${bug.status === 'solved' ? 'solved' : ''}">
      <div class="bug-card-top"><h3>${escapeHtml(bug.title)}</h3><span class="badge">${bug.status}</span></div>
      <p>${escapeHtml(bug.context)}</p>
      ${bug.solution ? `<p class="solution"><strong>Fix:</strong> ${escapeHtml(bug.solution)}</p>` : ''}
      <div class="card-actions"><button type="button" data-action="edit" data-id="${bug.id}">Edit</button><button type="button" data-action="delete" data-id="${bug.id}">Delete</button></div>
    </article>
  `).join('');
  bugList.querySelectorAll('[data-action="edit"]').forEach((button) => button.addEventListener('click', () => startEdit(bugs.find((bug) => bug.id === Number(button.dataset.id)))));
  bugList.querySelectorAll('[data-action="delete"]').forEach((button) => button.addEventListener('click', () => deleteBug(Number(button.dataset.id))));
}

async function saveBug(event) {
  event.preventDefault();
  formMessage.textContent = '';
  submitButton.disabled = true;
  const payload = { title: titleInput.value, context: contextInput.value, solution: solutionInput.value, status: statusInput.checked ? 'solved' : 'open' };
  const editing = Boolean(bugId.value);
  try {
    await request(editing ? `${API_URL}/${bugId.value}` : API_URL, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    resetForm();
    await loadBugs();
  } catch (error) {
    formMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

function startEdit(bug) {
  if (!bug) return;
  bugId.value = bug.id;
  titleInput.value = bug.title;
  contextInput.value = bug.context;
  solutionInput.value = bug.solution || '';
  statusInput.checked = bug.status === 'solved';
  formTitle.textContent = 'Edit bug';
  submitButton.innerHTML = 'Save changes <span>↗</span>';
  cancelButton.classList.remove('hidden');
  titleInput.focus();
  window.scrollTo({ top: document.querySelector('.form-panel').offsetTop - 20, behavior: 'smooth' });
}

async function deleteBug(id) {
  if (!window.confirm('Delete this bug from your learning log?')) return;
  try {
    await request(`${API_URL}/${id}`, { method: 'DELETE' });
    if (Number(bugId.value) === id) resetForm();
    await loadBugs();
  } catch (error) {
    showState('error', error.message);
  }
}

function resetForm() {
  form.reset();
  bugId.value = '';
  formTitle.textContent = 'New bug';
  submitButton.innerHTML = 'Save bug <span>↗</span>';
  cancelButton.classList.add('hidden');
  formMessage.textContent = '';
}

function showState(state, message = '') {
  loadingState.classList.toggle('hidden', state !== 'loading');
  errorState.classList.toggle('hidden', state !== 'error');
  emptyState.classList.add('hidden');
  bugList.classList.add('hidden');
  if (state === 'error') errorState.textContent = message;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

loadBugs();
