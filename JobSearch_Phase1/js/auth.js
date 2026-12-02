const SESSION_KEY = 'jobSearch_session';
function setSession (user) {
    const sessionData = {
        id:user.id,
        username:user.username,
        role:user.role,
        companyName:user.companyName || null
    };
    sessionStorage.setItem(SESSION_KEY,JSON.stringify(sessionData))
}
function getSession(){
    try{
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (raw === null) return null;
    return JSON.parse(raw);
    }catch (error){
        return null
    }
}
 function clearSession(){
    sessionStorage.removeItem(SESSION_KEY);
 }
 function getHomePage(role){
    return role === 'companyAdmin'?'admin-dashboard.html':'jobs.html';
 }
function requireLogin(){
    const session = getSession();
    if(!session){
        window.location.replace('login.html');
        return null;
    }
return session;
}
function requireRole(){
    const session = requireLogin();
    if(!session)return null;
    if(session.role !== role){
window.location.replace(getHomePage(session.role));
return null;
    }
document.body.classList.remove('protected-page')
return session
}
function redirectIfLoggedIn(){
const session = getSession();
if (session){
    window.location.replace(getHomePage(session.role));
}
}
async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
