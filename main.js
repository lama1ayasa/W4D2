
const regexRules = {
  fullName: {
    pattern: /^[\p{L}\s]{3,30}$/u,
    message: "الاسم يجب أن يحتوي على حروف فقط (3 إلى 30 حرف)."
  },
  username: {
    pattern: /^[a-zA-Z0-9_]{3,16}$/,
    message: "اسم المستخدم يجب أن يكون بالإنجليزية (3-16 حرف/رقم بدون مسافات)."
  },
  email: {
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: "يرجى إدخال بريد إلكتروني صحيح."
  },
  phone: {
    pattern: /^(05[69]\d{7}|\+?\d{9,14})$/,
    message: "رقم الهاتف غير صحيح (مثال: 0591234567 أو صيغة دولية)."
  },
  password: {
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
    message: "كلمة المرور يجب أن تكون 8 خانات وتتضمن حرف كبير، حرف صغير، رقم، ورمز خاص."
  }
};
class User {
  static totalUsers = 0;
  #password;
  constructor(name, username, email, phone, password, role = "User") {
    this.id = Date.now() + Math.floor(Math.random() * 1000);
    this.name = name;
    this.username = username;
    this.email = email;
    this.phone = phone;
    this.#password = password;
    this.role = role;
    this.createdAt = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' });
    User.totalUsers++;
  }
  getMaskedPassword() {
    return "•".repeat(Math.min(this.#password ? this.#password.length : 8, 12));
  }
  toPlainObject() {
    return {
      id: this.id,
      name: this.name,
      username: this.username,
      email: this.email,
      phone: this.phone,
      maskedPassword: this.getMaskedPassword(),
      role: this.role,
      createdAt: this.createdAt
    };
  }
  renderCard() {
    return `
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-slate-700 hover:shadow-2xl">
        <div class="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-amber-600 to-amber-400"></div>
        
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl font-bold">
              ${this.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 class="font-bold text-slate-100 text-lg">${this.name}</h3>
              <p class="text-xs text-amber-500/90 font-mono">@${this.username}</p>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            ${this.role}
          </span>
        </div>

        <div class="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-1 gap-2.5 text-xs text-slate-300">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-envelope text-slate-500 w-4"></i>
            <span>${this.email}</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-phone text-slate-500 w-4"></i>
            <span>${this.phone}</span>
          </div>
          <div class="flex items-center gap-2 font-mono text-slate-400">
            <i class="fa-solid fa-lock text-slate-500 w-4"></i>
            <span>Encapsulated Pass: <strong class="text-slate-200">${this.getMaskedPassword()}</strong></span>
          </div>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-800/50 flex justify-between items-center text-[10px] text-slate-500">
          <span>تاريخ التسجيل: ${this.createdAt}</span>
          <span class="font-mono">ID: #${this.id}</span>
        </div>
      </div>
    `;
  }
}
class Admin extends User {
  constructor(name, username, email, phone, password, permissions = ["إدارة النظام", "صلاحيات كاملة"]) {
    // Call parent constructor
    super(name, username, email, phone, password, "Admin");
    this.permissions = permissions;
  }
  renderCard() {
    return `
      <div class="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-amber-500/60 hover:shadow-amber-950/20">
        <div class="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600"></div>
        
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center text-xl font-bold">
              <i class="fa-solid fa-user-shield"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-100 text-lg flex items-center gap-2">
                ${this.name}
              </h3>
              <p class="text-xs text-amber-400 font-mono">@${this.username}</p>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
            <i class="fa-solid fa-shield-halved text-[10px]"></i>
            Admin
          </span>
        </div>

        <div class="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-1 gap-2.5 text-xs text-slate-300">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-envelope text-slate-500 w-4"></i>
            <span>${this.email}</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-phone text-slate-500 w-4"></i>
            <span>${this.phone}</span>
          </div>
          <div class="flex items-center gap-2 font-mono text-slate-400">
            <i class="fa-solid fa-key text-slate-500 w-4"></i>
            <span>Encapsulated Pass: <strong class="text-slate-200">${this.getMaskedPassword()}</strong></span>
          </div>
        </div>

        <!-- Admin Specific Permissions Badge -->
        <div class="mt-3 bg-amber-950/30 border border-amber-500/20 rounded-xl p-2.5 text-[11px] text-amber-200/90 flex items-center justify-between">
          <span class="font-semibold">الصلاحيات:</span>
          <div class="flex gap-1.5">
            ${this.permissions.map(p => `<span class="bg-amber-900/40 border border-amber-500/30 px-2 py-0.5 rounded text-[10px]">${p}</span>`).join('')}
          </div>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-800/50 flex justify-between items-center text-[10px] text-slate-500">
          <span>تاريخ التسجيل: ${this.createdAt}</span>
          <span class="font-mono">ID: #${this.id}</span>
        </div>
      </div>
    `;
  }
}
let registeredUsersList = [];
const form = document.getElementById("registrationForm");
const statusAlert = document.getElementById("statusAlert");
const profileContainer = document.getElementById("profileContainer");
const totalUsersCountEl = document.getElementById("totalUsersCount");
const resetBtn = document.getElementById("resetBtn");
const clearStorageBtn = document.getElementById("clearStorageBtn");

const inputs = {
  fullName: document.getElementById("fullName"),
  username: document.getElementById("username"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  password: document.getElementById("password")
};

const errors = {
  fullName: document.getElementById("nameError"),
  username: document.getElementById("usernameError"),
  email: document.getElementById("emailError"),
  phone: document.getElementById("phoneError"),
  password: document.getElementById("passwordError")
};
function initApp() {
  const savedUsers = localStorage.getItem("binx_registered_users");
  if (savedUsers) {
    try {
      const parsed = JSON.parse(savedUsers);
      registeredUsersList = parsed;
      User.totalUsers = registeredUsersList.length;
      updateTotalUsersUI();
      renderAllProfiles();
    } catch (e) {
      console.error("Error parsing LocalStorage", e);
    }
  }
}
function validateField(fieldName) {
  const value = inputs[fieldName].value.trim();
  const rule = regexRules[fieldName];
  
  if (!rule.pattern.test(value)) {
    errors[fieldName].textContent = rule.message;
    errors[fieldName].classList.remove("hidden");
    inputs[fieldName].classList.add("border-rose-500");
    inputs[fieldName].classList.remove("border-slate-800");
    return false;
  } else {
    errors[fieldName].classList.add("hidden");
    inputs[fieldName].classList.remove("border-rose-500");
    inputs[fieldName].classList.add("border-slate-800");
    return true;
  }
}
function validateForm() {
  let isValid = true;
  Object.keys(inputs).forEach(key => {
    const fieldValid = validateField(key);
    if (!fieldValid) isValid = false;
  });
  return isValid;
}

function clearValidationErrors() {
  Object.keys(errors).forEach(key => {
    errors[key].classList.add("hidden");
    inputs[key].classList.remove("border-rose-500");
    inputs[key].classList.add("border-slate-800");
  });
  statusAlert.classList.add("hidden");
}

function updateTotalUsersUI() {
  totalUsersCountEl.textContent = User.totalUsers;
}
function saveToLocalStorage() {
  localStorage.setItem("binx_registered_users", JSON.stringify(registeredUsersList));
}
function renderAllProfiles() {
  if (registeredUsersList.length === 0) {
    profileContainer.innerHTML = `
      <div class="bg-slate-900/50 border border-slate-800/60 rounded-2xl p-8 text-center space-y-3">
        <div class="w-12 h-12 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
          <i class="fa-solid fa-user text-xl"></i>
        </div>
        <p class="text-sm text-slate-400">لا يوجد حساب مسجل حالياً. قم بتعبئة النموذج لإنشاء البروفايل.</p>
      </div>
    `;
    return;
  }
  profileContainer.innerHTML = registeredUsersList.map(userData => {
    let userInstance;
    if (userData.role === "Admin") {
      userInstance = new Admin(userData.name, userData.username, userData.email, userData.phone, "dummy_pass");
    } else {
      userInstance = new User(userData.name, userData.username, userData.email, userData.phone, "dummy_pass", userData.role);
    }
    User.totalUsers = registeredUsersList.length;
    userInstance.id = userData.id;
    userInstance.createdAt = userData.createdAt;
    userInstance.getMaskedPassword = () => userData.maskedPassword || "••••••••";
    return userInstance.renderCard();
  }).join("");

  updateTotalUsersUI();
}
function showAlert(msg, isSuccess = true) {
  statusAlert.textContent = msg;
  statusAlert.className = `p-4 rounded-xl text-sm font-medium transition-all duration-300 ${
    isSuccess 
      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300" 
      : "bg-rose-500/10 border border-rose-500/30 text-rose-300"
  }`;
  statusAlert.classList.remove("hidden");
}
Object.keys(inputs).forEach(key => {
  inputs[key].addEventListener("input", () => {
    validateField(key);
  });
});
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateForm()) {
    showAlert("يرجى تصحيح الأخطاء المشار إليها بالأحمر قبل المتابعة.", false);
    return;
  }
  const name = inputs.fullName.value.trim();
  const username = inputs.username.value.trim();
  const email = inputs.email.value.trim();
  const phone = inputs.phone.value.trim();
  const password = inputs.password.value;
  const role = document.querySelector('input[name="userRole"]:checked').value;
  let newUser;
  if (role === "Admin") {
    newUser = new Admin(name, username, email, phone, password);
  } else {
    newUser = new User(name, username, email, phone, password, role);
  }
  registeredUsersList.unshift(newUser.toPlainObject());
  saveToLocalStorage();
  showAlert(`تم إنشاء حساب (${role})`, true);
  renderAllProfiles();
  form.reset();
  clearValidationErrors();
});
resetBtn.addEventListener("click", () => {
  form.reset();
  clearValidationErrors();
  showAlert("تم إعادة ضبط النموذج.", true);
  setTimeout(() => statusAlert.classList.add("hidden"), 2000);
});
clearStorageBtn.addEventListener("click", () => {
  if (confirm("هل أنت تأكد من مسح جميع البيانات من LocalStorage؟")) {
    localStorage.removeItem("binx_registered_users");
    registeredUsersList = [];
    User.totalUsers = 0;
    updateTotalUsersUI();
    renderAllProfiles();
    showAlert("تم مسح البيانات بنجاح.", true);
  }
});
initApp();