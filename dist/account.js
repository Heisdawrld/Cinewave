import { createClient } from '@supabase/supabase-js';

const db = createClient('https://cnopgpexsrvkurbptcuo.supabase.co', 'sb_publishable_Ez9Tr7WHQvM9L0cmaGakbw_6rhV0wnh');
const el = id => document.getElementById(id);
let user = null, mode = 'signup', generation = 0;
const personIcon = el('profile-button').innerHTML;
const displayName = () => String(user?.user_metadata?.display_name || '').trim().slice(0,40);
const message = text => { el('account-status').textContent = text; };
function screen(next = 'signup') {
  mode = next;
  el('account-name-label').hidden = next !== 'signup';
  el('account-name-label').style.display = next === 'signup' ? '' : 'none';
  el('account-name').required = next === 'signup';
  el('account-title').textContent = user && next !== 'password' ? 'Your account' : ({signup:'Join CINEVYNE',login:'Welcome back',reset:'Reset your password',password:'Choose a new password'})[next];
  el('account-form').hidden = Boolean(user) && next !== 'password';
  el('account-member').hidden = !user || next === 'password';
  el('account-email-label').hidden = next === 'password';
  el('account-email').required = next !== 'password';
  el('account-password-label').hidden = next === 'reset';
  el('account-password').required = next !== 'reset';
  el('account-password').autocomplete = next === 'login' ? 'current-password' : 'new-password';
  el('account-submit').textContent = ({signup:'Create account',login:'Sign in',reset:'Send reset email',password:'Save password'})[next];
  el('account-switch').textContent = next === 'signup' ? 'Already a member? Sign in' : 'New here? Create account';
  el('account-switch').hidden = next === 'password';
  el('account-reset').hidden = next !== 'login';
  el('account-email-display').textContent = [displayName(), user?.email].filter(Boolean).join(' · ');
  message('');
}
function open(next) {
  screen(next || 'signup');
  if (!el('account-dialog').open) el('account-dialog').showModal();
  document.body.classList.add('modal-open');
}
window.cinevyneAccount = {
  open,
  requireSignup() {
    open('signup');
    message('Create an account or sign in to save movies to your watchlist.');
  },
  async saveMovie(id, keep) {
    if (!user) return;
    const result = keep ? await db.from('watchlist').upsert({user_id:user.id,movie_id:id}) : await db.from('watchlist').delete().eq('user_id',user.id).eq('movie_id',id);
    if (result.error) window.dispatchEvent(new CustomEvent('account:notice',{detail:'Could not sync your watchlist. Please try again.'}));
  },
  async saveTastes(genres) {
    if (!user) return;
    const {error} = await db.from('taste_preferences').upsert({user_id:user.id,genres,updated_at:new Date().toISOString()});
    if (error) window.dispatchEvent(new CustomEvent('account:notice',{detail:'Could not sync your movie tastes.'}));
  }
};
async function loadAccount(session) {
  const token = ++generation;
  user = session?.user || null;
  const name = displayName();
  if (name) el('profile-button').textContent = [...name][0].toLocaleUpperCase();
  else el('profile-button').innerHTML = personIcon;
  let greeting = document.getElementById('personal-greeting');
  if (!greeting) { greeting = document.createElement('p'); greeting.id='personal-greeting'; greeting.className='eyebrow'; document.querySelector('.discovery-heading > div')?.prepend(greeting); }
  greeting.textContent = name ? `Welcome back, ${name}` : '';
  greeting.hidden = !name;
  el('profile-button').setAttribute('aria-label', user ? 'Your account' : 'Sign up or sign in');
  el('profile-button').title = user ? 'Your account' : 'Sign up or sign in';
  if (user) {
    const [list, tastes] = await Promise.all([db.from('watchlist').select('movie_id'),db.from('taste_preferences').select('genres').eq('user_id',user.id).maybeSingle()]);
    if (token !== generation) return;
    if (list.error || tastes.error) { message('Signed in, but your saved movies could not sync. Try again shortly.'); return; }
    window.dispatchEvent(new CustomEvent('account:data',{detail:{saved:list.data.map(x=>Number(x.movie_id)),tastes:tastes.data?.genres || []}}));
  } else window.dispatchEvent(new CustomEvent('account:data',{detail:null}));
  if (mode !== 'password') screen(mode);
}
db.auth.onAuthStateChange((event,session)=>{
  if (event === 'PASSWORD_RECOVERY') { user=session?.user; open('password'); }
  else setTimeout(()=>loadAccount(session),0);
});
el('account-switch').onclick=()=>screen(mode==='signup'?'login':'signup');
el('account-reset').onclick=()=>screen('reset');
el('account-signout').onclick=async()=>{ const {error}=await db.auth.signOut(); if(error) message(error.message); else screen('login'); };
el('account-form').onsubmit=async event=>{
  event.preventDefault();
  const submit=el('account-submit'); submit.disabled=true; message('Please wait…');
  const email=el('account-email').value.trim(), password=el('account-password').value;
  try {
    let result;
    if(mode==='signup') {
      const name = el('account-name').value.trim();
      if (!name) throw new Error('Please enter your display name.');
      result=await db.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:'https://cinevyne.netlify.app/'}});
    }
    else if(mode==='login') result=await db.auth.signInWithPassword({email,password});
    else if(mode==='reset') result=await db.auth.resetPasswordForEmail(email,{redirectTo:'https://cinevyne.netlify.app/'});
    else result=await db.auth.updateUser({password});
    if(result.error) throw result.error;
    el('account-password').value='';
    if(mode==='signup'&&!result.data.session) message('Check your email to confirm your account, then sign in here.');
    else if(mode==='reset') message('If this email has an account, a reset link will arrive shortly.');
    else if(mode==='password') { screen('login'); message('Password updated.'); }
    else message('You’re signed in. Your watchlist will sync across devices.');
  } catch(error) { message(error.message || 'Could not connect. Please try again.'); }
  finally { submit.disabled=false; }
};
