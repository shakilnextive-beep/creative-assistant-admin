// Bangla / English for the admin dashboard. The page is written in Bangla; with English on, every text the page shows
// (also what it draws later) is translated here: whole texts first, then pieces inside longer texts (longest first).
// The choice is kept in localStorage "ca-admin-lang". The key e-mail to buyers stays Bangla on purpose.
(function () {
  var EN = {
    "আজ": "Today", "মোট": "Total", " বার": " times",
    "ভিজিটর ও Tools": "Visitors & tools",
    "Website-এ ঢুকেছে": "Opened the website",
    "Plugin চালিয়ে দেখেছে": "Tried the plugin",
    "Download চেপেছে": "Pressed Download",
    "অ্যাকাউন্ট খুলেছে": "Made an account",
    "শুধু অ্যাকাউন্ট খুলেছে": "Only made an account",
    "পেমেন্ট ফর্ম খুলেছে": "Opened the payment form",
    "টাকা পাঠিয়েছে": "Sent payment",
    "কিনেছে": "Bought",
    "কিনতে গিয়ে ফিরে গেছে": "Left before buying",
    "কত দূর গেছে": "How far",
    "কোন Package": "Which package",
    "পেমেন্ট বাতিল হয়েছে": "Payment refused",
    "কেউ ফিরে যায়নি ✓": "Nobody left ✓",
    "কোন user কোন tool বেশি চালায়": "Which user uses which tool most",
    "সবচেয়ে বেশি": "Most used",
    "শেষবার": "Last time",
    "সবচেয়ে জনপ্রিয় tool": "Most popular tools",
    "কতবার": "Times",
    "কতজন": "People",
    "কোথা থেকে এসেছে": "Where they came from",
    "সরাসরি লিংক": "Direct link",
    "জায়গা": "Place",
    "কোন দেশ": "Which country",
    "দেশ": "Country",
    "দিন অনুযায়ী": "By day",
    "তারিখ": "Date",
    "ঢুকেছে": "Opened",
    "চালিয়ে দেখেছে": "Tried",
    "আনা হচ্ছে…": "Loading…",
    "আনা গেল না:": "Could not load:",
    "৭ দিন": "7 days",
    "৩০ দিন": "30 days",
    "১ বছর": "1 year",
    "Pro-তে Upgrade হয়েছে": "Upgraded to Pro",
    "Website-এ যারা শুধু ঢোকে তাদের নাম জানা যায় না, শুধু সংখ্যা। নাম দেখা যায় Creative Assistant-এ অ্যাকাউন্ট খুললে। Tool-এর হিসাবে ১০ মিনিটের কাজ = ১ বার।": "People who only open the website have no name here, just a count. Names appear once they make an account in Creative Assistant. For tools, 10 minutes of work = 1 time.",
    'লগইন': 'Log in', 'শুধু মালিকের জন্য': 'Owner only', 'ইমেইল': 'E-mail', 'পাসওয়ার্ড': 'Password',
    'পাসওয়ার্ড দেখান': 'Show password', 'পাসওয়ার্ড লুকান': 'Hide password', 'পাসওয়ার্ড ভুলে গেছেন?': 'Forgot password?',
    'অথবা': 'or', 'Google দিয়ে লগইন': 'Log in with Google', 'প্রথমবার?': 'First time?',
    'মালিকের অ্যাকাউন্ট খুলুন': 'Create the owner account',
    '(উপরে ইমেইল আর নতুন পাসওয়ার্ড দিয়ে)': '(with the e-mail and a new password above)',
    'ইউজার, পেমেন্ট আর Activation Key — সব এক জায়গায়': 'Users, payments and Activation Keys — all in one place',
    'লগইন হলো না:': 'Could not log in:', 'মালিকের অ্যাকাউন্ট নয়।': 'is not the owner account.',
    'ইমেইল আর কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন।': 'Enter an e-mail and a password of at least 8 characters.',
    'হলো না:': 'Failed:', 'অ্যাকাউন্ট তৈরি হয়েছে।': 'Account created.',
    '-এ একটা মেইল গেছে — খুলে Confirm চাপুন, তারপর এখানে লগইন করুন।': ' — an e-mail was sent there. Open it, press Confirm, then log in here.',
    'আগে উপরে আপনার ইমেইল লিখুন, তারপর আবার চাপুন।': 'Type your e-mail above first, then press it again.',
    'ডেমোতে কাজ করে না।': 'Does not work in the demo.', 'মেইল পাঠানো গেল না:': 'Could not send the e-mail:',
    '-এ একটা মেইল গেছে। মেইলের': ' — an e-mail was sent there. Open its',
    'link এই একই browser-এ খুলুন — নতুন পাসওয়ার্ড দেওয়ার ঘর আসবে।': 'link in this same browser — a box for the new password will appear.',
    'নতুন পাসওয়ার্ড': 'New password', 'নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)': 'New password (at least 8 characters)',
    'আবার লিখুন': 'Type it again', 'পাসওয়ার্ড বদলান': 'Change password', 'কমপক্ষে ৮ অক্ষর দিন।': 'Use at least 8 characters.',
    'দুই ঘরের পাসওয়ার্ড মেলেনি।': 'The two passwords do not match.', 'বদলানো গেল না:': 'Could not change it:',
    'পাসওয়ার্ড বদলানো হয়েছে।': 'Password changed.', 'লগআউট': 'Log out',
    // menu + pages
    'Basic করুন': 'Make Basic', 'Pro করুন': 'Make Pro', 'এই Key এখন': 'This key is now', 'সেভ হয়েছে — কয়েক মিনিটে সবার EditX-এ পৌঁছাবে': 'Saved — reaches everyone’s EditX within minutes',
    'টা বদল — এখনো সেভ হয়নি': ' changes — not saved yet', 'দাম (টাকা) — খালি রাখলে ইউজার দাম দেখবে না': 'Prices (taka) — leave empty to show no price',
    'Basic থেকে Pro-তে Upgrade': 'Upgrade from Basic to Pro', 'বাকি highlight style': 'Other highlight styles', 'None আর Colour সবসময় Basic': 'None and Colour are always Basic',
    'অনেক text একসাথে বদলানো সহ': 'incl. changing many texts at once',
    'কোন tool কোন plan-এ — Basic = সবাই পাবে, Pro = শুধু Pro ক্রেতা। সেভ দিলে কয়েক মিনিটে সবার EditX-এ বদলে যাবে (update লাগবে না)। কোনো কিছু Basic থেকে Pro-তে নিলে Basic ক্রেতাদের কাছ থেকে সেটা চলে যাবে — আগে ঘোষণা দিন।': 'Which tool is in which plan — Basic = everyone, Pro = Pro buyers only. Saving changes everyone’s EditX within minutes (no update needed). Moving something from Basic to Pro takes it away from Basic buyers — announce it first.',
    'সারসংক্ষেপ': 'Overview', 'পেমেন্ট যাচাই': 'Payment check', 'ইউজার': 'Users', 'ব্যবহার': 'Activity',
    'নোটিশ': 'Notices', 'সেটিংস': 'Settings', 'ডেমো': 'Demo',
    'ডেমো — এখনো ডেটাবেসের সাথে যুক্ত হয়নি। যা দেখছেন সব নমুনা।': 'Demo — not connected to the database yet. Everything here is sample data.',
    'মোট ইউজার': 'Total users', 'EditX চালু (Key)': 'EditX active (Key)', 'আজ সক্রিয়': 'Active today',
    'যাচাই বাকি': 'To check', 'এ মাসের আয়': 'This month’s income',
    '⏳ পেমেন্ট যাচাই — bKash/Nagad অ্যাপে TrxID মিলিয়ে Confirm দিন': '⏳ Payment check — match the TrxID in the bKash/Nagad app, then Confirm',
    'কোনো পেমেন্ট যাচাই বাকি নেই ✓': 'No payments waiting ✓', 'সাম্প্রতিক ব্যবহার': 'Recent activity',
    'কখন': 'When', 'কী করেছে': 'What', 'কম্পিউটার': 'Computer', 'নাম': 'Name', 'নাম / ইমেইল': 'Name / e-mail',
    'অবস্থা': 'Status', 'মাধ্যম': 'Method', 'নম্বর': 'Number', 'যে নম্বর থেকে': 'From number', 'ধরন': 'Type',
    'দাম': 'Price', 'টাকা': 'Tk', 'যোগ দিয়েছে': 'Joined', 'শেষ দেখা': 'Last seen', 'তৈরি': 'Made',
    'Key চালু করেছে': 'Activated a key', 'পেমেন্ট পাঠিয়েছে': 'Sent a payment', 'Tool চালিয়েছে': 'Used a tool',
    'এইমাত্র': 'just now', 'মিনিট আগে': 'min ago', 'ঘণ্টা আগে': 'hours ago', 'গতকাল': 'yesterday',
    'এখনো কিছু নেই': 'Nothing yet', 'কিছু নেই': 'Nothing', 'কেউ নেই': 'No one', 'এখনো কোনো Key নেই': 'No keys yet',
    'এখনো কোনো নোটিশ নেই': 'No notices yet', 'ডেটা আনা গেল না:': 'Could not load data:',
    'নতুন পেমেন্ট এসেছে — যাচাই করুন': 'A new payment arrived — please check it',
    // actions
    'Confirm হয়েছে': 'Confirmed', 'অপেক্ষায়': 'Waiting', 'বাতিল': 'Rejected', 'পেমেন্ট বাতিল': 'Reject payment',
    'বাতিল করুন': 'Reject', '✕ বাতিল': '✕ Reject', 'কারণ (ইউজার দেখবে)': 'Reason (the user will see it)',
    'TrxID মেলেনি': 'TrxID did not match', 'বাতিল হলো — ইউজার Manager-এ কারণ দেখবে': 'Rejected — the user sees the reason in the Manager',
    'Smart Editor · ১ মাস': 'Smart Editor · 1 month', '+৩০ দিন': '+30 days', 'Smart Editor আরও ৩০ দিন চালু করা হলো': 'Smart Editor extended by 30 days',
    'Smart Editor — প্রতি মাসের দাম (টাকা)': 'Smart Editor — price per month (taka)', '-এর Smart Editor চালু হলো — চলবে': ' — Smart Editor is on until',
    '✉ আবার পাঠান': '✉ Send again', '✉ ইমেইলে পাঠানো হচ্ছে…': '✉ Sending by e-mail…', '✉ পাঠানো হচ্ছে…': '✉ Sending…',
    '✓ Key ইমেইলে পাঠানো হয়েছে:': '✓ Key sent by e-mail to', 'মেইল গেল না:': 'E-mail not sent:',
    'এক মিনিট পরে আবার পাঠান (একই ইমেইলে খুব তাড়াতাড়ি পাঠানো যায় না)।': 'Send again in a minute (the same address cannot get mails that fast).',
    'ডেমো — আসলে মেইল যায়নি': 'Demo — no mail was really sent',
    '✓ Key তৈরি হয়েছে': '✓ Key created', '📋 কপি': '📋 Copy', '✉ ইমেইল': '✉ E-mail', '✉ Gmail-এ পাঠান': '✉ Send with Gmail',
    'কপি হয়েছে:': 'Copied:', 'কপি করুন:': 'Copy this:', 'আপনার EditX Activation Key': 'Your EditX Activation Key',
    'Key দিন': 'Give key', 'পেমেন্ট ছাড়া Key দিন': 'Give a key without payment', '+ পেমেন্ট ছাড়া Key দিন': '+ Give a key without payment',
    'টিম মেম্বার বা উপহার — যার অ্যাকাউন্ট আছে তার ইমেইল দিন': 'Team member or gift — enter the e-mail of someone who has an account',
    'Key বানান': 'Make key', '-এর জন্য': '', 'EditX Pro · ১ কম্পিউটার': 'EditX Pro · 1 computer',
    'চালু': 'Active', '🔒 লক': '🔒 Locked', 'ফ্রি': 'Free', 'বন্ধ': 'Off', 'বন্ধ করুন': 'Turn off', 'আবার চালু': 'Turn on again',
    'Key বন্ধ করা হলো': 'Key turned off', 'Key আবার চালু': 'Key on again', 'PC বদলানো যাবে': 'PC change allowed',
    'PC বদলের অনুমতি': 'Allow PC change', '⚠ অন্য PC-তে Key দিতে চেয়েছে': '⚠ Tried the key on another PC',
    'ইউজার এখন নতুন কম্পিউটারে Key দিতে পারবে। দিলেই পুরোনোটা ছেড়ে যাবে।': 'The user can now enter the key on a new computer; the old one is released then.',
    'ব্লক': 'Block', 'ব্লক করা হলো': 'Blocked', 'আনব্লক': 'Unblock', 'আনব্লক হলো': 'Unblocked', 'ঠিক আছে': 'OK',
    // notices + settings
    'নতুন নোটিশ — সবার EditX-এর 🔔-তে যাবে': 'New notice — goes to everyone’s EditX 🔔', 'শিরোনাম': 'Title',
    'শিরোনাম লিখুন': 'Write a title', 'লেখা': 'Text', 'লিংক (ইচ্ছা হলে)': 'Link (optional)', 'পাঠান': 'Send',
    'নোটিশ পাঠানো হলো': 'Notice sent', 'আগের নোটিশ': 'Earlier notices', 'আগের সব': 'All earlier',
    'কোথায় টাকা পাঠাবে': 'Where users send money', 'ব্যাংক': 'Bank',
    'ব্যাংক (অ্যাকাউন্টের নাম, নম্বর, ব্যাংক, শাখা)': 'Bank (account name, number, bank, branch)',
    'EditX-এর দাম (টাকা) — খালি রাখলে ইউজার দাম দেখবে না': 'EditX price (Tk) — leave empty and users see no price',
    'দামের পাশে লেখা': 'Text next to the price', 'WhatsApp নম্বর': 'WhatsApp number', 'যোগাযোগ': 'Contact',
    'সেভ করুন': 'Save', 'সেভ হয়েছে — ইউজাররা Manager-এ এগুলোই দেখবে': 'Saved — users see these in the Manager',
    'একটা Key কয়টা কম্পিউটারে চলবে, − / + দিয়ে ঠিক করুন। পুরোনো PC "সরান" দিলে সেই জায়গায় নতুন PC-তে Key দেওয়া যাবে।': 'Set with − / + how many computers a key may run on. "Remove" an old PC to free its place for a new one.',
    '🎁 আজীবন ফ্রি': '🎁 Free for life', 'ফ্রি বাতিল': 'Cancel free', 'Smart Editor সারা জীবন ফ্রি': 'Smart Editor free for life',
    ' — Smart Editor সারা জীবন ফ্রি দেবেন?': ' — give Smart Editor free for life?', ' — আজীবন ফ্রি বাতিল করবেন? Smart Editor এখনই বন্ধ হবে।': ' — cancel free for life? Smart Editor stops now.',
    'Smart Editor এখন আজীবন ফ্রি 🎁': 'Smart Editor is now free for life 🎁', 'আজীবন ফ্রি বাতিল হলো': 'Free for life cancelled',
    'সরান': 'Remove', 'এই কম্পিউটার সরান': 'Remove this computer', 'কম্পিউটার কমান': 'Fewer computers', 'আরও কম্পিউটার': 'More computers',
    'এই কম্পিউটার সরাবেন?': 'Remove this computer?', 'কম্পিউটার সরানো হলো — ওখানে EditX আর চলবে না': 'Computer removed — EditX stops working there',
    'এই Key এখন ': 'This key now runs on ', 'টা কম্পিউটারে চলবে': ' computers',
    '১ Key = ১ কম্পিউটার। অন্য PC-তে চালাতে চাইলে': '1 key = 1 computer. To use it on another PC',
    '🔍 নাম, ইমেইল, TrxID…': '🔍 Name, e-mail, TrxID…', '🔍 Key, নাম, ইমেইল, কম্পিউটার…': '🔍 Key, name, e-mail, computer…',
    '🔍 নাম বা ইমেইল…': '🔍 Name or e-mail…', 'Inbox-এ না পেলে Spam folder-এ দেখুন।': 'Not in your Inbox? Look in the Spam folder.', 'দিন।': '.'
  };
  var DIG = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  var MON = { 'জানু': 'Jan', 'ফেব': 'Feb', 'মার্চ': 'Mar', 'এপ্রি': 'Apr', 'মে': 'May', 'জুন': 'Jun', 'জুল': 'Jul', 'আগ': 'Aug', 'সেপ': 'Sep', 'অক্টো': 'Oct', 'নভে': 'Nov', 'ডিসে': 'Dec' };
  var keys = Object.keys(EN).sort(function (a, b) { return b.length - a.length; });
  var lang = 'bn';
  try { lang = localStorage.getItem('ca-admin-lang') === 'en' ? 'en' : 'bn'; } catch (e) {}

  function tr(t) {
    if (lang !== 'en' || !t || !/[ঀ-৿]/.test(t)) return t;
    var lead = t.match(/^\s*/)[0], tail = t.match(/\s*$/)[0], core = t.trim();
    if (EN[core] != null) return lead + EN[core] + tail;
    var out = t.replace(/[০-৯]/g, function (d) { return DIG[d]; })
      .replace(/(\d+) (জানু|ফেব|মার্চ|এপ্রি|মে|জুন|জুল|আগ|সেপ|অক্টো|নভে|ডিসে), (\d{4})/g, function (m, d, mo, y) { return d + ' ' + MON[mo] + ' ' + y; });
    for (var i = 0; i < keys.length; i++) if (out.indexOf(keys[i]) >= 0) out = out.split(keys[i]).join(EN[keys[i]]);
    return out.replace(/[০-৯]/g, function (d) { return DIG[d]; });
  }
  window.T = tr;

  // remember each node's Bangla original so switching back is exact
  var orig = new WeakMap(), busy = false;
  function doText(n) {
    var o = orig.get(n);
    if (o == null || (n.nodeValue !== o.shown)) { o = { bn: n.nodeValue }; orig.set(n, o); }
    var v = tr(o.bn); o.shown = v; if (n.nodeValue !== v) n.nodeValue = v;
  }
  function doAttrs(el) {
    ['placeholder', 'title'].forEach(function (a) {
      if (!el.hasAttribute || !el.hasAttribute(a)) return;
      var k = 'data-bn-' + a, cur = el.getAttribute(a), saved = el.getAttribute(k), shown = el.getAttribute(k + '-s');
      if (saved == null || cur !== shown) { saved = cur; el.setAttribute(k, saved); }
      var v = tr(saved); el.setAttribute(k + '-s', v); if (cur !== v) el.setAttribute(a, v);
    });
  }
  function walk(root) {
    busy = true;
    if (root.nodeType === 3) doText(root);
    else if (root.nodeType === 1) {
      if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE') { busy = false; return; }
      doAttrs(root);
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      for (var n = w.nextNode(); n; n = w.nextNode()) {
        if (n.nodeType === 3) { var p = n.parentNode; if (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.tagName === 'TEXTAREA')) continue; doText(n); }
        else doAttrs(n);
      }
    }
    busy = false;
  }
  function paintSwitches() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.innerHTML = '<button data-l="bn">বাংলা</button><button data-l="en">English</button>';
      b.querySelectorAll('button').forEach(function (x) {
        x.classList.toggle('on', x.dataset.l === lang);
        x.onclick = function () { set(x.dataset.l); };
      });
    });
  }
  function set(l) {
    lang = l; try { localStorage.setItem('ca-admin-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'en' ? 'en' : 'bn';
    paintSwitches(); walk(document.body);
  }
  window.caAdminLang = set;

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
    paintSwitches(); walk(document.body);
    new MutationObserver(function (ms) {
      if (busy) return;
      ms.forEach(function (m) {
        if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
        else m.addedNodes.forEach(function (n) { if (!(n.closest && n.closest('[data-lang]'))) walk(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
  });
})();
