document.querySelectorAll('.reveal').forEach(el=>{
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('show'); });
  }, {threshold:.12});
  io.observe(el);
});

const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const symbol = btn.querySelector('span:last-child');
    item.classList.toggle('open');
    if(symbol) symbol.textContent = item.classList.contains('open') ? '−' : '+';
  });
});

const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById(btn.dataset.tab);
    if(panel) panel.classList.add('active');
  });
});

const bars = document.querySelectorAll('.bar-fill');
if (bars.length){
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.width = entry.target.dataset.fill + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, {threshold:.35});
  bars.forEach(bar => barObserver.observe(bar));
}

const chatToggle = document.getElementById('chatToggle');
const chatBox = document.getElementById('chatBox');
const chatResponse = document.getElementById('chatResponse');
if(chatToggle && chatBox){
  chatToggle.addEventListener('click', () => chatBox.classList.toggle('open'));
}
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const key = chip.dataset.demo;
    let text = '';
    if(key === 'lead'){
      text = 'A new inquiry comes in. The AI assistant extracts the company name, need, urgency, and probable service category, then prepares a concise handoff summary for the sales or operations team.';
    } else if(key === 'workflow'){
      text = 'Suggested workflow: website intake → AI classification → CRM record → internal task creation → calendar reminder → proposal draft support → weekly KPI summary.';
    } else {
      text = 'Ethical AI means the system is positioned around transparency, practical value, known limitations, and responsible use rather than hype or misleading automation claims.';
    }
    if(chatResponse) chatResponse.innerHTML = '<strong>Demo Response:</strong> ' + text;
  });
});