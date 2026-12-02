document.addEventListener('DOMContentLoaded', function () {
  const heroActions = document.getElementById('hero-actions');
  const featuredGrid = document.getElementById('featured-jobs-grid');
  const featuredEmpty = document.getElementById('featured-empty');

  const session = getSession();

  // Update Hero buttons based on current role
  heroActions.replaceChildren();
  if (!session) {
    const loginLink = document.createElement('a');
    loginLink.href = 'login.html';
    loginLink.className = 'btn btn-primary';
    loginLink.textContent = 'Log In';

    const signupLink = document.createElement('a');
    signupLink.href = 'signup.html';
    signupLink.className = 'btn btn-outline';
    signupLink.textContent = 'Sign Up';

    heroActions.append(loginLink, signupLink);
  } else if (session.role === 'companyAdmin') {
    const dashLink = document.createElement('a');
    dashLink.href = 'admin-dashboard.html';
    dashLink.className = 'btn btn-primary';
    dashLink.textContent = 'My Job Postings';

    const addLink = document.createElement('a');
    addLink.href = 'job-form.html';
    addLink.className = 'btn btn-outline';
    addLink.textContent = 'Add New Job';

    heroActions.append(dashLink, addLink);
  } else {
    const browseLink = document.createElement('a');
    browseLink.href = 'jobs.html';
    browseLink.className = 'btn btn-primary';
    browseLink.textContent = 'Browse Open Jobs';

    const appsLink = document.createElement('a');
    appsLink.href = 'my-applications.html';
    appsLink.className = 'btn btn-outline';
    appsLink.textContent = 'My Applications';

    heroActions.append(browseLink, appsLink);
  }

  // Render up to 3 Open jobs from storage
  const openJobs = find(TABLE.JOBS, job => job.status === 'Open').slice(0, 3);
  featuredGrid.replaceChildren();

  if (openJobs.length === 0) {
    featuredEmpty.hidden = false;
    return;
  }

  featuredEmpty.hidden = true;

  openJobs.forEach(function (job) {
    const card = document.createElement('article');
    card.className = 'card job-card';

    const header = document.createElement('div');
    header.className = 'job-header';

    const titleWrap = document.createElement('div');
    const idSpan = document.createElement('span');
    idSpan.className = 'job-id';
    idSpan.textContent = 'Job #' + job.id;

    const titleH3 = document.createElement('h3');
    titleH3.textContent = job.title;
    titleWrap.append(idSpan, titleH3);

    const badge = document.createElement('span');
    badge.className = 'badge badge-open';
    badge.textContent = job.status;
    header.append(titleWrap, badge);

    const metaList = document.createElement('ul');
    metaList.className = 'job-meta';

    const metaItems = [
      job.companyName,
      job.salary.toLocaleString() + ' EGP/month',
      job.yearsOfExperience + (job.yearsOfExperience === 1 ? ' year exp.' : ' years exp.')
    ];
    metaItems.forEach(text => {
      const li = document.createElement('li');
      li.textContent = text;
      metaList.appendChild(li);
    });

    const desc = document.createElement('p');
    desc.className = 'text-muted';
    desc.textContent = job.description;

    const actions = document.createElement('div');
    actions.className = 'actions';
    const detailsLink = document.createElement('a');
    detailsLink.href = 'job-details.html?id=' + job.id;
    detailsLink.className = 'btn btn-primary btn-sm';
    detailsLink.textContent = 'View Details';
    actions.appendChild(detailsLink);

    card.append(header, metaList, desc, actions);
    featuredGrid.appendChild(card);
  });
});