// Application de démonstration : connexion par OpenID Connect (code + PKCE), boutons selon les rôles du jeton.
// Aucun jeton n'est gardé : chaque chargement de la page repasse par Keycloak, qui reconnaît la session ouverte.
'use strict';
const $ = (id) => document.getElementById(id);
const b64url = (octets) => btoa(String.fromCharCode(...new Uint8Array(octets))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const hasard = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
const lire = (jeton) => JSON.parse(new TextDecoder().decode(
  Uint8Array.from(atob(jeton.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));

async function demarrer() {
  const config = await (await fetch('config.json', { cache: 'no-store' })).json();
  if (JSON.stringify(config).includes('TODO')) {
    $('message').textContent = "Le fichier config.json de cette application n'est pas encore complété.";
    return;
  }
  const oidc = `${location.origin}/realms/${encodeURIComponent(config.realm)}/protocol/openid-connect`;
  const retour = location.origin + location.pathname;
  const cle = 'connexion ' + location.pathname;
  const parametres = new URLSearchParams(location.search);
  const essai = JSON.parse(sessionStorage.getItem(cle) || 'null');
  sessionStorage.removeItem(cle);

  if (parametres.has('error')) {
    $('message').textContent = 'Connexion refusée : ' + parametres.get('error');
    return;
  }
  if (!parametres.has('code') || !essai || essai.etat !== parametres.get('state')) {
    const verification = hasard();
    const etat = hasard();
    sessionStorage.setItem(cle, JSON.stringify({ verification, etat }));
    const defi = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verification)));
    location.replace(`${oidc}/auth?` + new URLSearchParams({
      client_id: config.client, redirect_uri: retour, response_type: 'code', scope: 'openid',
      state: etat, code_challenge: defi, code_challenge_method: 'S256',
    }));
    return;
  }

  history.replaceState(null, '', retour);
  const reponse = await fetch(`${oidc}/token`, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'authorization_code', client_id: config.client, redirect_uri: retour,
      code: parametres.get('code'), code_verifier: essai.verification,
    }),
  });
  if (!reponse.ok) {
    $('message').textContent = 'Keycloak refuse de donner le jeton (' + reponse.status + '). Rechargez la page.';
    return;
  }
  const jetons = await reponse.json();
  const jeton = lire(jetons.access_token);
  const roles = jeton.realm_access?.roles ?? [];

  $('personne').textContent = `Connecté : ${jeton.name ?? jeton.preferred_username} (${jeton.preferred_username})`;
  for (const bouton of document.querySelectorAll('button[data-role]')) {
    bouton.disabled = !roles.includes(bouton.dataset.role);
    bouton.onclick = () => {
      $('message').textContent = Date.now() / 1000 > jeton.exp
        ? 'Votre jeton a expiré : rechargez la page.'
        : `« ${bouton.textContent} » : action simulée, acceptée.`;
    };
  }
  $('mon-jeton').textContent = JSON.stringify({
    iss: jeton.iss, preferred_username: jeton.preferred_username, realm_access: jeton.realm_access,
    iat: jeton.iat, exp: jeton.exp,
  }, null, 2);
  $('duree').textContent = `Durée de vie : ${Math.round((jeton.exp - jeton.iat) / 60)} minutes (exp moins iat).`;
  $('deconnexion').onclick = async () => {
    await fetch(`${oidc}/logout`, {
      method: 'POST',
      body: new URLSearchParams({ client_id: config.client, refresh_token: jetons.refresh_token }),
    });
    location.assign('/');
  };
  $('contenu').hidden = false;
}

demarrer().catch((erreur) => { $('message').textContent = 'Erreur : ' + erreur.message; });
