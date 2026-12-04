// Envoie la notification du soir à Fabienne. Lancé par GitHub Actions.
const webpush = require('web-push');
const msgs = require('./messages.json');
const PUB = 'BPVQ2A21a1FZRUFAHGlNpv6mtQpd_t9LQmGv1UrBYRp4TOV7IwPaRBNlDrMpLl8WQjkU-iBGAYtRXTpj6HzTM-c';
const priv = process.env.VAPID_PRIVATE, sub = process.env.PUSH_SUB;
if (!priv || !sub) { console.log('Secrets manquants (VAPID_PRIVATE, PUSH_SUB) : rien à envoyer.'); process.exit(0); }
webpush.setVapidDetails('mailto:nocturne@example.com', PUB, priv);
const day = Math.floor(Date.now() / 864e5);
const [title, body] = msgs[day % msgs.length];
let subscription; try { subscription = JSON.parse(Buffer.from(sub.trim(), 'base64').toString()); } catch (e) { subscription = JSON.parse(sub); }
webpush.sendNotification(subscription, JSON.stringify({ title, body }))
  .then(r => console.log('Envoyé :', title, r.statusCode))
  .catch(e => { console.error('Échec', e.statusCode, e.body, e.message); process.exit(1); });
