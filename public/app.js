const config = window.SUPABASE_CONFIG || {};
const configWarning = document.getElementById('config-warning');
const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const authForm = document.getElementById('auth-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const toggleMode = document.getElementById('toggle-mode');
const toggleLabel = document.getElementById('toggle-label');
const messageEl = document.getElementById('message');
const userEmailEl = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');

let supabaseClient = null;
let isSignUp = false;

if (!config.url || !config.anonKey) {
  configWarning.classList.remove('hidden');
} else {
  supabaseClient = window.supabase.createClient(config.url, config.anonKey);

  // ถ้ามี session ค้างอยู่ (เคย login แล้ว) ให้แสดงหน้า user เลย
  supabaseClient.auth.getSession().then(({ data: { session } }) => {
    if (session) showUser(session.user);
  });

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    if (session) {
      showUser(session.user);
    } else {
      showAuth();
    }
  });
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

function clearMessage() {
  messageEl.className = 'message hidden';
}

function showUser(user) {
  userEmailEl.textContent = user.email;
  authSection.classList.add('hidden');
  userSection.classList.remove('hidden');
}

function showAuth() {
  authSection.classList.remove('hidden');
  userSection.classList.add('hidden');
}

toggleMode.addEventListener('click', (e) => {
  e.preventDefault();
  isSignUp = !isSignUp;
  formTitle.textContent = isSignUp ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ';
  submitBtn.textContent = isSignUp ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ';
  toggleLabel.textContent = isSignUp ? 'มีบัญชีอยู่แล้ว?' : 'ยังไม่มีบัญชี?';
  toggleMode.textContent = isSignUp ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก';
  clearMessage();
});

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!supabaseClient) {
    showMessage('ยังไม่ได้ตั้งค่า Supabase', 'error');
    return;
  }

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  submitBtn.disabled = true;
  submitBtn.textContent = 'กำลังดำเนินการ...';
  clearMessage();

  try {
    if (isSignUp) {
      const { data, error } = await supabaseClient.auth.signUp({ email, password });
      if (error) throw error;
      // ถ้าเปิด email confirmation ไว้ Supabase จะยังไม่สร้าง session ทันที
      if (data.session) {
        showMessage('สมัครสมาชิกสำเร็จ!', 'success');
      } else {
        showMessage('สมัครสำเร็จ! กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี', 'success');
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
    }
  } catch (error) {
    showMessage(translateError(error.message), 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = isSignUp ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ';
  }
});

logoutBtn.addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  clearMessage();
});

function translateError(msg) {
  const map = {
    'Invalid login credentials': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
    'Email not confirmed': 'กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ',
    'User already registered': 'อีเมลนี้ถูกใช้สมัครไปแล้ว',
    'Password should be at least 6 characters.': 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร',
  };
  return map[msg] || msg;
}
