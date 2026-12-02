    function createNavLink (text,href,currentPage){
        const li =document.createElement('li');
        const a =document.createElement('a');
        a.textContent=text;
        a.href = href;
        if(currentPage === href){
            a.classList.add('active');
        }
        li.appendChild(a);
        return li;
    }
    function createUserTag(text){
        const li =document.createElement('li');
        const span =document.createElement('span');
        span.className='user-tag';
        span.textContent = text;
       li.appendChild(span);
        return li;
         }

    function renderNavbar(){
        const navList = document.querySelector('.nav-links');
        if(!navList)return;
        navList.replaceChildren();
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const session = getSession();
        if(!session){
            navList.appendChild(createNavLink('Home', 'index.html', currentPage));
    navList.appendChild(createNavLink('Login', 'login.html', currentPage));
    navList.appendChild(createNavLink('Sign Up', 'signup.html', currentPage));
    return;
        }
            navList.appendChild(createNavLink('Home', 'index.html', currentPage));
    
if (session.role === 'companyAdmin') {
    navList.appendChild(createNavLink('My Job Postings', 'admin-dashboard.html', currentPage));
    navList.appendChild(createNavLink('Add Job', 'job-form.html', currentPage));
    navList.appendChild(createUserTag(session.username + ' (' + session.companyName + ')'));
  } else {
    navList.appendChild(createNavLink('Browse Jobs', 'jobs.html', currentPage));
    navList.appendChild(createNavLink('My Applications', 'my-applications.html', currentPage));
    navList.appendChild(createUserTag(session.username));
  }
const logoutLi = document.createElement('li');
  const logoutLink = document.createElement('a');
logoutLink.textContent = 'Logout';
  logoutLink.href = 'login.html';
  logoutLink.addEventListener('click', function (event) {
    event.preventDefault();
    clearSession();
    window.location.replace('login.html');
  });
  logoutLi.appendChild(logoutLink);
  navList.appendChild(logoutLi);
}

document.addEventListener('DOMContentLoaded', renderNavbar);