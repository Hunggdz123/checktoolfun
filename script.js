const loginScreen = document.querySelector('#login-screen');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const passwordInput = document.querySelector('#password');
const togglePassword = document.querySelector('#toggle-password');
const logoutButton = document.querySelector('#logout-button');
const LOGIN_KEY = 'tool-bao-con-authenticated';

function setAuthenticated(authenticated) {
  document.body.classList.toggle('is-authenticated', authenticated);
  loginScreen.setAttribute('aria-hidden', String(authenticated));
  if (!authenticated) {
    loginForm.reset();
    loginError.textContent = '';
    passwordInput.type = 'password';
    togglePassword.textContent = 'Hiện';
    togglePassword.setAttribute('aria-label', 'Hiện mật khẩu');
  }
}

if (sessionStorage.getItem(LOGIN_KEY) === 'true') setAuthenticated(true);

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = loginForm.username.value.trim();
  const password = loginForm.password.value;
  if (username === 'f1tool' && password === '123456@') {
    sessionStorage.setItem(LOGIN_KEY, 'true');
    setAuthenticated(true);
    document.querySelector('#custom-rate')?.focus();
    return;
  }
  loginError.textContent = 'Tài khoản hoặc mật khẩu không đúng.';
  passwordInput.select();
});

togglePassword.addEventListener('click', () => {
  const visible = passwordInput.type === 'text';
  passwordInput.type = visible ? 'password' : 'text';
  togglePassword.textContent = visible ? 'Hiện' : 'Ẩn';
  togglePassword.setAttribute('aria-label', visible ? 'Hiện mật khẩu' : 'Ẩn mật khẩu');
});

logoutButton.addEventListener('click', () => {
  sessionStorage.removeItem(LOGIN_KEY);
  setAuthenticated(false);
  document.querySelector('#username').focus();
});

const outcomeButtons = document.querySelectorAll('.outcome-button');
const outcomeInputs = document.querySelectorAll('.outcome-percent input');
const outcomeGrid = document.querySelector('.outcome-grid');
outcomeGrid.classList.add('rates-hidden');
const customRate = document.querySelector('#custom-rate');
const checkButton = document.querySelector('#check-button');
const resultRate = document.querySelector('#result-rate');
let resultPill = document.querySelector('#result-pill');
let resultMessage = document.querySelector('#result-message');
const meterFill = document.querySelector('#meter-fill');
const historyList = document.querySelector('#history-list');
const clearButton = document.querySelector('#clear-button');

outcomeInputs.forEach((input) => { input.readOnly = true; });
outcomeButtons.forEach((button) => { button.tabIndex = -1; });

const realtimeClock = document.querySelector('.control-panel .section-kicker');
function updateRealtimeClock() {
  realtimeClock.textContent = new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}
updateRealtimeClock();
setInterval(updateRealtimeClock, 1000);

const robot = document.createElement('img');
robot.className = 'robot-companion';
robot.src = 'images/robot-bg.png';
robot.alt = 'Robot đứng nhìn xuống bảng chọn tỷ lệ';
document.querySelector('.control-panel').prepend(robot);
const robotStatus = document.createElement('div');
robotStatus.className = 'robot-status';
robotStatus.textContent = 'A.I ĐANG XÂM NHẬP';
document.querySelector('.control-panel').prepend(robotStatus);
const controlPanel = document.querySelector('.control-panel');
const robotLaser = document.createElement('div');
robotLaser.className = 'robot-laser';
controlPanel.append(robotLaser);
let laserTargetIndex = 2;

function positionRobotLaser() {
  const target = outcomeInputs[laserTargetIndex];
  const panelRect = controlPanel.getBoundingClientRect();
  const robotRect = robot.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const startX = robotRect.left + robotRect.width / 2 - panelRect.left;
  const startY = robotRect.top + robotRect.height * 0.38 - panelRect.top;
  const endX = targetRect.left + targetRect.width / 2 - panelRect.left;
  const endY = targetRect.top + targetRect.height / 2 - panelRect.top;
  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI - 90;
  robotLaser.style.left = `${startX - 70}px`;
  robotLaser.style.top = `${startY}px`;
  robotLaser.style.height = `${length}px`;
  robotLaser.style.transform = `rotate(${angle}deg)`;
}

function setRobotLaser(active, targetIndex = laserTargetIndex) {
  laserTargetIndex = targetIndex;
  controlPanel.classList.toggle('laser-active', active);
  if (active) requestAnimationFrame(positionRobotLaser);
}

window.addEventListener('resize', positionRobotLaser);

customRate.type = 'url';
customRate.removeAttribute('min');
customRate.removeAttribute('max');
customRate.removeAttribute('value');
customRate.value = '';
customRate.placeholder = 'Dán đường link web cần kiểm tra';
customRate.setAttribute('aria-label', 'Đường link web cần kiểm tra');
customRate.parentElement.querySelector('span')?.remove();
customRate.type = 'number';
customRate.min = '0';
customRate.max = '100';
customRate.value = '93';
customRate.placeholder = '';
customRate.setAttribute('aria-label', 'Tỉ lệ muốn sửa');
document.querySelector('label[for="custom-rate"]').textContent = 'Tỉ lệ muốn sửa';

document.querySelector('.result-content').innerHTML = `
  <div class="result-label">TỈ LỆ ĐÃ CHỌN</div>
  <label class="preset-label" for="preset-select">Chọn nhanh bộ tỷ lệ</label>
  <select id="preset-select" class="preset-select" aria-label="Chọn nhanh bộ tỷ lệ"></select>
  <div class="result-rates">
    <div class="result-rate-item"><div class="result-rate-edit"><input class="result-rate-input" id="result-green" type="number" min="0" max="100" value="0"><b>%</b></div><span>Tỉ lệ xanh</span></div>
    <div class="result-rate-item"><div class="result-rate-edit"><input class="result-rate-input" id="result-draw" type="number" min="0" max="100" value="0"><b>%</b></div><span>Hòa</span></div>
    <div class="result-rate-item"><div class="result-rate-edit"><input class="result-rate-input" id="result-red" type="number" min="0" max="100" value="0"><b>%</b></div><span>Đỏ</span></div>
  </div>
  <div class="result-pill" id="result-pill"><span>✓</span> ĐỎ</div>
  <p class="result-message" id="result-message">Tỉ lệ đang được chọn</p>
`;
resultPill = document.querySelector('#result-pill');
resultMessage = document.querySelector('#result-message');
const sideRateSplit = document.createElement('div');
sideRateSplit.className = 'side-rate-split';
sideRateSplit.setAttribute('aria-label', 'Tong hop ty le');
sideRateSplit.innerHTML = '<div class="side-rate-card red"><strong id="side-red-rate">0<span>%</span></strong><small>TỈ LỆ ĐỎ CAO</small></div><div class="side-rate-card con"><strong id="side-con-rate">0<span>%</span></strong><small>TỈ LỆ CON CAO<br>(XANH + HÒA)</small></div>';
resultPill.before(sideRateSplit);
const resultContent = document.querySelector('.result-content');
resultContent.classList.add('rates-hidden');
const resultInputs = document.querySelectorAll('.result-rate-input');
resultInputs.forEach((input) => { input.readOnly = true; });
const sideRedRate = document.querySelector('#side-red-rate');
const sideConRate = document.querySelector('#side-con-rate');
function updateSideRateSummary() {
  const green = Number(document.querySelector('#result-green').value) || 0;
  const draw = Number(document.querySelector('#result-draw').value) || 0;
  const red = Number(document.querySelector('#result-red').value) || 0;
  sideRedRate.innerHTML = `${red}<span>%</span>`;
  sideConRate.innerHTML = `${green + draw}<span>%</span>`;
}
const presetSelect = document.querySelector('#preset-select');
const ratePickerGrid = document.createElement('div');
ratePickerGrid.className = 'rate-picker-grid';
ratePickerGrid.innerHTML = '<div class="rate-picker red"><label for="red-rate-select">TỈ LỆ ĐỎ CAO</label><select id="red-rate-select" aria-label="Tỉ lệ đỏ cao"></select></div><div class="rate-picker con"><label for="con-rate-select">TỔNG XANH + HÒA</label><select id="con-rate-select" aria-label="Tổng xanh và hòa"></select></div>';
presetSelect.after(ratePickerGrid);
const redRateSelect = ratePickerGrid.querySelector('#red-rate-select');
const conRateSelect = ratePickerGrid.querySelector('#con-rate-select');
for (let red = 90; red <= 99; red += 1) redRateSelect.add(new Option(`${red}%`, red));
for (let total = 1; total <= 10; total += 1) {
  for (let green = 0; green <= total; green += 1) {
    const draw = total - green;
    if (green === 0 && draw === 0) continue;
    conRateSelect.add(new Option(`Xanh ${green}% + Hòa ${draw}% = ${total}%`, `${green}-${draw}`));
  }
}
function applyCombinedRateChoice(greenValue, drawValue) {
  const green = Math.max(0, Number(greenValue) || 0);
  const draw = Math.max(0, Number(drawValue) || 0);
  const con = green + draw;
  const red = 100 - con;
  redRateSelect.value = String(red);
  conRateSelect.value = `${green}-${draw}`;
  resultInputs[0].value = green;
  resultInputs[1].value = draw;
  resultInputs[2].value = red;
  outcomeInputs.forEach((input, index) => {
    input.value = [green, draw, red][index];
    input.closest('.outcome-item').querySelector('.outcome-button').dataset.rate = input.value;
    resizeOutcomeInput(input);
  });
  updateSideRateSummary();
}
redRateSelect.addEventListener('change', () => {
  const total = 100 - Number(redRateSelect.value);
  const option = [...conRateSelect.options].find((item) => Number(item.value.split('-')[0]) + Number(item.value.split('-')[1]) === total);
  if (option) {
    const [green, draw] = option.value.split('-').map(Number);
    applyCombinedRateChoice(green, draw);
  }
});
conRateSelect.addEventListener('change', () => {
  const [green, draw] = conRateSelect.value.split('-').map(Number);
  applyCombinedRateChoice(green, draw);
});
const presetPlaceholder = document.createElement('option');
presetPlaceholder.value = '';
presetPlaceholder.textContent = '— Chọn bộ tỷ lệ trước —';
presetPlaceholder.disabled = true;
presetPlaceholder.selected = true;
presetSelect.append(presetPlaceholder);
const presets = [];
for (let green = 1; green <= 10; green += 1) {
  for (let draw = 1; draw <= 10; draw += 1) {
    const red = 100 - green - draw;
    if (red >= 90 && red <= 99) presets.push({ green, draw, red });
  }
}
presets.forEach(({ green, draw, red }) => {
  const option = document.createElement('option');
  option.value = `${green}-${draw}-${red}`;
  option.textContent = `Xanh ${green}%  ·  Hòa ${draw}%  ·  Đỏ ${red}%`;
  presetSelect.append(option);
});
function applyPreset(preset) {
  const values = [preset.green, preset.draw, preset.red];
  resultInputs.forEach((input, index) => { input.value = values[index]; });
  pendingOutcomeIndex = null;
  outcomeButtons.forEach((button) => button.classList.remove('selected'));
  resultChoiceButtons.querySelectorAll('button').forEach((button) => button.classList.remove('selected'));
  resultMessage.textContent = 'Đã chọn bộ tỷ lệ hợp lệ · tổng 100%';
  resultMessage.style.color = '';
}
presetSelect.addEventListener('change', () => {
  const [green, draw, red] = presetSelect.value.split('-').map(Number);
  applyPreset({ green, draw, red });
  updateSideRateSummary();
});
const resultChoiceButtons = document.createElement('div');
let pendingOutcomeIndex = null;
resultChoiceButtons.className = 'result-choice-buttons';
resultChoiceButtons.innerHTML = '<button class="result-choice-button green" data-index="0">XANH</button><button class="result-choice-button draw" data-index="1">HÒA</button><button class="result-choice-button red" data-index="2">ĐỎ</button>';
resultPill.before(resultChoiceButtons);
resultChoiceButtons.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
  const index = Number(button.dataset.index);
  pendingOutcomeIndex = index;
  resultChoiceButtons.querySelectorAll('button').forEach((item, itemIndex) => item.classList.toggle('selected', itemIndex === index));
  resultPill.innerHTML = `<span>✓</span> ${button.textContent}`;
  resultMessage.textContent = `Tỉ lệ ${button.textContent.toLowerCase()} đang được chọn`;
  resultPill.style.background = index === 0 ? 'linear-gradient(100deg,#2e9c9b,#3473b8)' : index === 1 ? 'linear-gradient(100deg,#9d718d,#655b83)' : 'linear-gradient(100deg,#ec438c,#b43bd0)';
}));
resultInputs.forEach((input) => input.addEventListener('input', () => {
  const value = Math.max(0, Math.min(100, Number(input.value) || 0));
  input.value = value;
}));
const customRateSuffix = document.createElement('span');
customRateSuffix.textContent = '%';
customRate.parentElement.append(customRateSuffix);
document.querySelector('label[for="custom-rate"]').textContent = 'Đường link web cần kiểm tra';

document.querySelector('label[for="custom-rate"]').textContent = 'Tỉ lệ muốn sửa';

customRate.type = 'url';
customRate.removeAttribute('min');
customRate.removeAttribute('max');
customRate.value = '';
customRate.placeholder = 'Nhập đường link web bất kỳ';
customRate.setAttribute('aria-label', 'Đường link web cần kiểm tra');
customRate.parentElement.querySelector('span')?.remove();
document.querySelector('label[for="custom-rate"]').textContent = 'Nhập trang web cần check';
checkButton.innerHTML = 'CHECK CỔNG CON <span>→</span>';

function resizeOutcomeInput(input) {
  input.style.width = `calc(${Math.max(input.value.length, 1)}ch + 6px)`;
}

function randomizeRates() {
  const green = Math.floor(Math.random() * 6) + 1;
  const draw = Math.floor(Math.random() * (11 - green));
  const red = 100 - green - draw;
  const values = [green, draw, red];
  outcomeInputs.forEach((input, index) => {
    input.value = values[index];
    resizeOutcomeInput(input);
    input.closest('.outcome-item').querySelector('.outcome-button').dataset.rate = values[index];
  });
  return values;
}

function updateResult(value, outcome = 'CON') {
  const rate = Math.max(0, Math.min(100, Number(value) || 0));
  document.querySelector('#result-green').value = outcomeInputs[0].value || 0;
  document.querySelector('#result-draw').value = outcomeInputs[1].value || 0;
  document.querySelector('#result-red').value = outcomeInputs[2].value || 0;
  updateSideRateSummary();
  outcomeButtons.forEach((button) => button.classList.toggle('selected', button.dataset.outcome === outcome));
  resultChoiceButtons.querySelectorAll('button').forEach((button, index) => {
    button.classList.toggle('selected', outcomeButtons[index].dataset.outcome === outcome);
  });
  resultRate.innerHTML = `${rate}<span>%</span>`;
  meterFill.style.width = `${rate}%`;
  resultPill.innerHTML = `<span>✓</span> ${outcome}`;
  resultMessage.textContent = `Tỉ lệ ${outcome.toLowerCase()} đang được chọn`;
  resultPill.style.background = outcome === 'XANH' ? 'linear-gradient(100deg,#2e9c9b,#3473b8)' : outcome === 'ĐỎ' ? 'linear-gradient(100deg,#ec438c,#b43bd0)' : 'linear-gradient(100deg,#9d718d,#655b83)';
  return rate;
}

function addHistory(rate, outcome) {
  const row = document.createElement('div');
  row.className = 'history-row';
  row.innerHTML = `<span class="history-time">Vừa xong</span><strong>${rate}%</strong><span class="history-result">${outcome}</span><span class="history-check">✓</span>`;
  historyList.prepend(row);
}

outcomeButtons.forEach((button) => button.addEventListener('click', () => updateResult(button.dataset.rate, button.dataset.outcome)));
outcomeInputs.forEach((input) => input.addEventListener('input', () => { resizeOutcomeInput(input); if (input.value === '') return; const outcome = input.closest('.outcome-item').querySelector('.outcome-button').dataset.outcome; updateResult(input.value, outcome); }));
checkButton.addEventListener('click', () => {
  if (!redRateSelect.value || !conRateSelect.value) {
    resultMessage.textContent = 'Hãy chọn bộ tỷ lệ bên phải trước.';
    resultMessage.style.color = '#ff8dbd';
    return;
  }
  if (!customRate.value.trim()) {
    resultMessage.textContent = 'Hãy nhập đường link web trước khi báo kết quả.';
    resultMessage.style.color = '#ff8dbd';
    customRate.focus();
    return;
  }
  if (pendingOutcomeIndex === null) pendingOutcomeIndex = 2;
  if (false && pendingOutcomeIndex === null) {
    resultMessage.textContent = 'Hãy chọn XANH, HÒA hoặc ĐỎ trước.';
    resultMessage.style.color = '#ff8dbd';
    return;
  }
  const values = [...resultInputs].map((input) => input.value);
  const total = values.reduce((sum, value) => sum + (Number(value) || 0), 0);
  if (total !== 100) {
    resultMessage.textContent = `Tổng 3 tỷ lệ hiện tại là ${total}%. Cần đủ 100%.`;
    resultMessage.style.color = '#ff8dbd';
    return;
  }
  resultMessage.style.color = '';
  values.forEach((value, index) => {
    outcomeInputs[index].value = value;
    outcomeButtons[index].dataset.rate = value;
    resizeOutcomeInput(outcomeInputs[index]);
  });
  outcomeGrid.classList.remove('rates-hidden');
  const index = pendingOutcomeIndex;
  const outcome = outcomeButtons[index].dataset.outcome;
  const rate = updateResult(values[index], outcome);
  setRobotLaser(true, index);
  robotStatus.classList.remove('is-flashing');
  void robotStatus.offsetWidth;
  robotStatus.classList.add('is-flashing');
  addHistory(rate, outcome);
  checkButton.textContent = 'ĐÃ CẬP NHẬT ✓';
  setTimeout(() => { checkButton.innerHTML = 'BÁO KẾT QUẢ <span>→</span>'; }, 1200);
});
clearButton.addEventListener('click', () => { historyList.innerHTML = '<p style="color:#81758e;font-size:11px;text-align:center">Chưa có lịch sử kiểm tra</p>'; });
outcomeInputs.forEach(resizeOutcomeInput);
queueMicrotask(() => {
  outcomeInputs.forEach((input) => {
    input.value = [4, 3, 93][outcomeInputs.indexOf(input)];
    input.closest('.outcome-item').querySelector('.outcome-button').dataset.rate = input.value;
    resizeOutcomeInput(input);
  });
  resultInputs.forEach((input, index) => { input.value = [4, 3, 93][index]; });
  redRateSelect.value = '93';
  conRateSelect.value = '4-3';
  outcomeButtons.forEach((button) => button.classList.remove('selected'));
  resultChoiceButtons.querySelectorAll('button').forEach((button) => button.classList.remove('selected'));
  pendingOutcomeIndex = null;
  resultPill.innerHTML = '<span>✓</span> CHƯA CHỌN';
  resultMessage.textContent = 'Chọn tỷ lệ bên phải rồi bấm CHECK CỔNG CON';
  resultMessage.style.color = '';
  setRobotLaser(false);
});
updateResult(outcomeInputs[2].value, 'ĐỎ');
