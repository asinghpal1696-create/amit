// ===================== AUTH TABS =====================
function switchAuthTab(tab){
  document.getElementById('loginTabBtn').classList.toggle('active', tab === 'login');
  document.getElementById('signupTabBtn').classList.toggle('active', tab === 'signup');
  document.getElementById('loginForm').classList.toggle('active', tab === 'login');
  document.getElementById('signupForm').classList.toggle('active', tab === 'signup');
}

// ===================== AUTH SUBMIT (demo only — no backend) =====================
function handleAuthSubmit(e){
  e.preventDefault();
  // Yahan aap apna backend/API call jod sakte hain (fetch/axios se)
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('appScreen').classList.add('visible');
}

function handleLogout(){
  document.getElementById('appScreen').classList.remove('visible');
  document.getElementById('authScreen').style.display = 'grid';
}

// ===================== SIDEBAR TOGGLE (mobile) =====================
document.getElementById('hamburgerBtn').addEventListener('click', function(){
  document.getElementById('sidebar').classList.toggle('open');
});

// ===================== SIDEBAR FILTER =====================
function setActiveFilter(e, key){
  e.preventDefault();
  document.querySelectorAll('.sidebar-link').forEach(link => link.classList.remove('active'));
  e.currentTarget.classList.add('active');

  const titles = {
    all: 'सभी सामग्री', recent: 'हाल की फाइलें', starred: 'पसंदीदा',
    maths: 'गणित', science: 'विज्ञान', history: 'इतिहास', english: 'अंग्रेज़ी'
  };
  document.getElementById('contentTitle').textContent = titles[key] || 'सभी सामग्री';

  document.querySelectorAll('.file-card').forEach(card => {
    if (key === 'all' || key === 'recent' || key === 'starred'){
      card.style.display = '';
    } else {
      card.style.display = (card.dataset.subject === key) ? '' : 'none';
    }
  });

  document.getElementById('sidebar').classList.remove('open');
}

// ===================== GRID / LIST VIEW =====================
function setView(mode){
  const grid = document.getElementById('fileGrid');
  document.getElementById('gridViewBtn').classList.toggle('active', mode === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', mode === 'list');
  grid.classList.toggle('list-view', mode === 'list');
}

// ===================== UPLOAD MODAL =====================
function openUploadModal(){
  document.getElementById('uploadModal').classList.add('visible');
}
function closeUploadModal(){
  document.getElementById('uploadModal').classList.remove('visible');
}

// ===================== DRAG & DROP =====================
const dropzone = document.getElementById('dropzone');
['dragenter','dragover'].forEach(evt =>
  dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add('drag-over'); })
);
['dragleave','drop'].forEach(evt =>
  dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove('drag-over'); })
);
dropzone.addEventListener('drop', e => {
  const files = e.dataTransfer.files;
  if (files.length) openUploadModal();
});
