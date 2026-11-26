const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');

let login = localStorage.getItem('nameParametr');

function toggleModalAuth() {
  modalAuth.classList.toggle('is-open');
  loginInput.style.borderColor = '';
}

function authorized() {
  console.log('Авторизовано');

  userName.textContent = login;
  userName.style.display = 'inline';

  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'block';

  buttonOut.addEventListener('click', logOut);
}

function logOut() {
  login = null;
  localStorage.removeItem('nameParametr');

  buttonAuth.style.display = '';
  userName.style.display = '';
  buttonOut.style.display = '';
  userName.textContent = '';

  buttonOut.removeEventListener('click', logOut);

  checkAuth();
}

function notAuthorized() {
  console.log('Не авторизовано');

  function logIn(event) {
    event.preventDefault();

    if (loginInput.value.trim()) {
      login = loginInput.value.trim();

      localStorage.setItem('nameParametr', login);

      toggleModalAuth();

      buttonAuth.removeEventListener('click', toggleModalAuth);
      closeAuth.removeEventListener('click', toggleModalAuth);
      logInForm.removeEventListener('submit', logIn);

      logInForm.reset();

      checkAuth();
    } else {
      loginInput.style.borderColor = 'red';
      loginInput.value = '';
    }
  }

  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

checkAuth();