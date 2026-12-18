(() => {
  'use strict';
  const AUTH_KEY = 'raed_crm_auth_v1';
  const DATA_KEY = 'raed_crm_leads_v1';
  const SESSION_KEY = 'raed_crm_session_v1';
  const $ = id => document.getElementById(id);
  const authCard = $('authCard'), app = $('crmApp'), authForm = $('authForm');
  const statuses = ['جديد', 'تم التواصل', 'مهتم', 'طلب مؤكد', 'غير مهتم'];
  let leads = loadLeads();
  let toastTimer;

  function loadLeads() {
    try { const value = JSON.parse(localStorage.getItem(DATA_KEY) || '[]'); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }
  function saveLeads() { localStorage.setItem(DATA_KEY, JSON.stringify(leads)); }
  function getAuth() { try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch { return null; } }
  function toB64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))); }
  async function passwordHash(password, salt) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: Uint8Array.from(atob(salt), c => c.charCodeAt(0)), iterations: 180000, hash: 'SHA-256' }, key, 256);
    return toB64(bits);
  }
  function showAuth() {
    authCard.hidden = false; app.hidden = true;
    const setup = !getAuth();
    $('authTitle').textContent = setup ? 'إنشاء حساب المدير' : 'تسجيل الدخول';
    $('authCopy').textContent = setup ? 'أنشئ بيانات دخول لهذا المتصفح لبدء إعداد مساحة العمل.' : 'لوحة إدارة العملاء واستفسارات الجملة.';
    $('authSubmit').textContent = setup ? 'إنشاء الحساب والدخول' : 'تسجيل الدخول';
    $('confirmWrap').hidden = !setup;
    $('authPass').autocomplete = setup ? 'new-password' : 'current-password';
    $('authError').textContent = '';
  }
  function showApp(username) {
    authCard.hidden = true; app.hidden = false;
    $('signedUser').textContent = username;
    render();
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function statusClass(status) { return ({ 'جديد':'s-new', 'تم التواصل':'s-contact', 'مهتم':'s-interest', 'طلب مؤكد':'s-won', 'غير مهتم':'s-lost' })[status] || 's-new'; }
  function formatDate(value) {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('ar-LB', { day:'numeric', month:'short', year:'numeric' }).format(date);
  }
  function render() {
    const query = $('searchBox').value.trim().toLocaleLowerCase('ar');
    const selected = $('statusFilter').value;
    const filtered = leads.filter(lead => {
      const matchStatus = selected === 'all' || lead.status === selected;
      const haystack = [lead.name, lead.contact, lead.phone, lead.area, lead.type, lead.notes].join(' ').toLocaleLowerCase('ar');
      return matchStatus && (!query || haystack.includes(query));
    }).sort((a,b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));

    $('statTotal').textContent = String(leads.length);
    $('statFollow').textContent = String(leads.filter(x => ['جديد','تم التواصل','مهتم'].includes(x.status)).length);
    $('statWon').textContent = String(leads.filter(x => x.status === 'طلب مؤكد').length);
    const value = leads.filter(x => x.status === 'طلب مؤكد').reduce((sum,x) => sum + (Number(x.value) || 0), 0);
    $('statValue').textContent = '$' + value.toLocaleString('en-US', { maximumFractionDigits: 0 });
    $('resultTotal').textContent = `${filtered.length} سجل`;
    $('emptyMsg').hidden = filtered.length !== 0;
    $('leadRows').innerHTML = filtered.map(lead => {
      const phone = escapeHTML(lead.phone);
      const href = `https://wa.me/${String(lead.phone || '').replace(/\D/g, '')}`;
      return `<tr>
        <td><span class="client-name">${escapeHTML(lead.name)}</span><span class="client-sub">${escapeHTML(lead.contact || '—')}</span></td>
        <td><span class="phone">${phone || '—'}</span><span class="client-sub">${escapeHTML(lead.area || '—')}</span></td>
        <td>${escapeHTML(lead.type || 'استفسار عام')}</td>
        <td><span class="status ${statusClass(lead.status)}">${escapeHTML(lead.status)}</span></td>
        <td>${lead.value ? '$' + Number(lead.value).toLocaleString('en-US') : '—'}</td>
        <td>${formatDate(lead.updatedAt)}${lead.followup ? `<span class="client-sub">متابعة: ${formatDate(lead.followup)}</span>` : ''}</td>
        <td><div class="row-actions"><a href="${href}" target="_blank" rel="noopener" aria-label="واتساب" title="واتساب">☏</a><button data-edit="${escapeHTML(lead.id)}" aria-label="تعديل" title="تعديل">✎</button><button data-delete="${escapeHTML(lead.id)}" aria-label="حذف" title="حذف">⌫</button></div></td>
      </tr>`;
    }).join('');
    $('leadRows').querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => openLead(button.dataset.edit)));
    $('leadRows').querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click', () => deleteLead(button.dataset.delete)));
  }
  function notify(message) {
    const node = $('toast'); node.textContent = message; node.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 2400);
  }
  function openLead(id = '') {
    const form = $('leadForm'); form.reset(); $('leadId').value = id;
    const record = leads.find(x => x.id === id);
    $('formTitle').textContent = record ? 'تعديل بيانات العميل' : 'إضافة سجل جديد';
    if (record) {
      $('leadName').value = record.name || ''; $('leadContact').value = record.contact || '';
      $('leadPhone').value = record.phone || ''; $('leadArea').value = record.area || '';
      $('leadType').value = record.type || 'استفسار عام'; $('leadStatus').value = record.status || 'جديد';
      $('leadValue').value = record.value || ''; $('leadFollowup').value = record.followup || ''; $('leadNotes').value = record.notes || '';
    }
    $('leadDialog').showModal();
  }
  function deleteLead(id) {
    if (!confirm('هل تريد حذف هذا السجل؟ لا يمكن التراجع عن الحذف.')) return;
    leads = leads.filter(x => x.id !== id); saveLeads(); render(); notify('تم حذف السجل');
  }
  function exportCSV() {
    const rows = [['العميل / المتجر','جهة التواصل','الهاتف','المنطقة','نوع الاهتمام','الحالة','القيمة USD','موعد المتابعة','الملاحظات'], ...leads.map(x => [x.name,x.contact,x.phone,x.area,x.type,x.status,x.value,x.followup,x.notes])];
    const csv = '\ufeff' + rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g,'""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `raed-crm-${new Date().toISOString().slice(0,10)}.csv`; link.click(); URL.revokeObjectURL(url);
  }

  authForm.addEventListener('submit', async event => {
    event.preventDefault();
    const user = $('authUser').value.trim(); const pass = $('authPass').value;
    const error = $('authError'); const saved = getAuth();
    $('authSubmit').disabled = true;
    try {
      if (!saved) {
        if (user.length < 3) throw new Error('اسم المستخدم يجب أن يكون 3 أحرف على الأقل.');
        if (pass.length < 8) throw new Error('كلمة المرور يجب أن تكون 8 أحرف على الأقل.');
        if (pass !== $('authConfirm').value) throw new Error('تأكيد كلمة المرور غير مطابق.');
        const salt = toB64(crypto.getRandomValues(new Uint8Array(16)));
        const hash = await passwordHash(pass, salt);
        localStorage.setItem(AUTH_KEY, JSON.stringify({ user, salt, hash }));
        sessionStorage.setItem(SESSION_KEY, user); showApp(user);
      } else {
        if (user !== saved.user || await passwordHash(pass, saved.salt) !== saved.hash) throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة.');
        sessionStorage.setItem(SESSION_KEY, user); showApp(user);
      }
    } catch (err) {
      error.textContent = err instanceof Error && err.message ? err.message : 'تعذر إكمال الدخول. استخدم الموقع عبر HTTPS أو localhost.';
    } finally { $('authSubmit').disabled = false; }
  });

  $('addLeadBtn').addEventListener('click', () => openLead());
  $('emptyAdd').addEventListener('click', () => openLead());
  $('dialogClose').addEventListener('click', () => $('leadDialog').close());
  $('cancelLead').addEventListener('click', () => $('leadDialog').close());
  $('leadDialog').addEventListener('click', event => { if (event.target === $('leadDialog')) $('leadDialog').close(); });
  $('leadForm').addEventListener('submit', event => {
    event.preventDefault();
    const id = $('leadId').value;
    const previous = leads.find(x => x.id === id);
    const record = {
      id: id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
      name: $('leadName').value.trim(), contact: $('leadContact').value.trim(), phone: $('leadPhone').value.trim(),
      area: $('leadArea').value.trim(), type: $('leadType').value, status: $('leadStatus').value,
      value: Number($('leadValue').value) || 0, followup: $('leadFollowup').value, notes: $('leadNotes').value.trim(),
      updatedAt: new Date().toISOString(), createdAt: previous?.createdAt || new Date().toISOString(),
    };
    leads = previous ? leads.map(x => x.id === id ? record : x) : [record, ...leads];
    saveLeads(); $('leadDialog').close(); render(); notify(previous ? 'تم تحديث بيانات العميل' : 'تمت إضافة السجل');
  });
  $('searchBox').addEventListener('input', render);
  $('statusFilter').addEventListener('change', render);
  $('exportBtn').addEventListener('click', exportCSV);
  $('logoutBtn').addEventListener('click', () => { sessionStorage.removeItem(SESSION_KEY); authForm.reset(); showAuth(); });

  const auth = getAuth();
  const session = sessionStorage.getItem(SESSION_KEY);
  if (auth && session === auth.user) showApp(session); else showAuth();
})();
