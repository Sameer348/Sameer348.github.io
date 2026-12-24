// The wallet that receives payments, on BNB Smart Chain (BEP20). Orders stay closed while it is empty.
const WALLET = '0x337793e54403f3bf74126db61adae5d38871f710';
const MAIL = 'contact@sameertahir.online';
// Name, profiles, price for a month and a year, and the plan's number at Freemius.
const PLANS = { starter: ['Starter', 10, 7, 70, 89877], pro: ['Pro', 50, 19, 190, 89878], business: ['Business', 300, 39, 390, 89879] };
const $ = (query) => document.querySelector(query);
const open = /^0x[0-9a-fA-F]{40}$/.test(WALLET);

const mailto = (subject, body) => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const period = $('.period');
if (period) {
  const show = () => {
    const chosen = period.elements.period.value;
    document.querySelectorAll('b[data-month]').forEach((item) => { item.textContent = `$${item.dataset[chosen]}`; });
    document.querySelectorAll('[data-unit]').forEach((item) => { item.textContent = `a ${chosen}`; });
    document.querySelectorAll('[data-bill]').forEach((item) => { item.textContent = item.dataset[chosen]; });
    document.querySelectorAll('[data-plan]').forEach((item) => { item.href = `buy.html?plan=${item.dataset.plan}&period=${chosen}`; });
  };
  period.addEventListener('change', show);
  show();
}

const order = $('#order');
if (order) {
  const asked = new URLSearchParams(location.search);
  const { plan, period: pays, way } = order.elements;
  if (Object.hasOwn(PLANS, asked.get('plan'))) plan.value = asked.get('plan');
  if (asked.get('period') === 'month') pays.value = 'month';
  const chosen = () => {
    const [name, count, month, year, id] = PLANS[plan.value];
    const yearly = pays.value === 'year';
    return { text: `Almari ${name}, ${count} profiles, 1 ${yearly ? 'year' : 'month'}`, total: yearly ? year : month, page: `https://checkout.freemius.com/product/50749/plan/${id}/?billing_cycle=${yearly ? 'annual' : 'monthly'}&cancel_url=${encodeURIComponent(location.href.split('?')[0])}` };
  };
  const show = () => {
    const { text, total, page } = chosen();
    const card = way.value === 'card';
    $('#card').hidden = !card;
    $('#closed').hidden = card || open;
    $('#open').hidden = card || !open;
    $('#pay').href = page;
    $('#unit').textContent = card ? 'US dollars' : 'USDT';
    $('#rate').hidden = card;
    $('#what').textContent = text;
    order.querySelectorAll('[data-total]').forEach((item) => { item.textContent = total; });
    $('#ask').href = mailto(text, `Please tell me when I can buy ${text}.`);
  };
  $('#wallet').textContent = WALLET;
  $('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(WALLET);
      $('#copy').textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren($('#wallet'));
      $('#copy').textContent = 'Selected, now copy it';
    }
    setTimeout(() => { $('#copy').textContent = 'Copy address'; }, 2500);
  });
  order.addEventListener('change', show);
  order.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!open || way.value === 'card') return;
    const { text, total } = chosen();
    location.href = mailto(`Order: ${text}`, `Plan: ${text}\nPaid: ${total} USDT (BEP20)\nTransaction ID: ${$('#hash').value.trim()}\nSend the licence key to: ${$('#email').value.trim()}\nName for the invoice: ${$('#buyer').value.trim()}\nCountry: ${$('#country').value.trim()}`);
    $('#sent').textContent = `If your email app did not open, send the plan, transaction ID and your email address to ${MAIL}.`;
  });
  show();
}
