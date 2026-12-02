const session = requireRole('user');

document.addEventListener('DOMContentLoaded', function () {
  if (!session) return;

  const appsSection = document.getElementById('applications-section');
  const appsGrid = document.getElementById('applications-grid');
  const emptySection = document.getElementById('empty-section');

  const myApps = find(
    TABLE.APPLICATIONS,
    app => Number(app.userId) === Number(session.id)
  );

  appsGrid.replaceChildren();

  if (myApps.length === 0) {
    appsSection.hidden = true;
    emptySection.hidden = false;
    return;
  }

  appsSection.hidden = false;
  emptySection.hidden = true;

  myApps.forEach(function (app) {
    const job = getById(TABLE.JOBS, app.jobId);
    if (!job) return;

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

    const badgesWrap = document.createElement('div');
    const appliedBadge = document.createElement('span');
    appliedBadge.className = 'badge badge-applied';
    appliedBadge.textContent = 'Applied';

    const statusBadge = document.createElement('span');
    statusBadge.className =
      'badge ' + (job.status === 'Open' ? 'badge-open' : 'badge-closed');
    statusBadge.textContent = job.status;

    badgesWrap.append(appliedBadge, ' ', statusBadge);
    header.append(titleWrap, badgesWrap);

    const metaList = document.createElement('ul');
    metaList.className = 'job-meta';

    const metaItems = [
      job.companyName,
      job.salary.toLocaleString() + ' EGP/month',
      'Applied on: ' + app.applyDate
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
    detailsLink.className = 'btn btn-outline btn-sm';
    detailsLink.textContent = 'View Job Details';
    actions.appendChild(detailsLink);

    card.append(header, metaList, desc, actions);
    appsGrid.appendChild(card);
  });
});