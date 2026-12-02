const session = requireRole('user');

document.addEventListener('DOMContentLoaded', function () {
  if (!session) return;

  const searchForm = document.getElementById('search-form');
  const titleInput = document.getElementById('filter-title');
  const expInput = document.getElementById('filter-exp');
  const clearBtn = document.getElementById('clear-filters-btn');
  const emptyClearBtn = document.getElementById('empty-clear-btn');
  const jobsGrid = document.getElementById('jobs-grid');
  const resultsCount = document.getElementById('results-count');
  const emptySection = document.getElementById('empty-section');

  const initialTitle = new URLSearchParams(window.location.search).get('title');
  if (initialTitle) {
    titleInput.value = initialTitle;
  }

  function createJobCard(job) {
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
    return card;
  }

  function renderJobs() {
    const titleQuery = normalizeText(titleInput.value);
    const expRaw = expInput.value.trim();

    const matchingJobs = find(TABLE.JOBS, function (job) {
      if (job.status !== 'Open') return false;

      if (titleQuery && !normalizeText(job.title).includes(titleQuery)) {
        return false;
      }

      if (expRaw !== '' && Number(job.yearsOfExperience) > Number(expRaw)) {
        return false;
      }

      return true;
    });

    jobsGrid.replaceChildren();
    resultsCount.textContent =
      'Showing ' + matchingJobs.length + (matchingJobs.length === 1 ? ' open job' : ' open jobs');

    if (matchingJobs.length === 0) {
      emptySection.hidden = false;
      return;
    }

    emptySection.hidden = true;
    matchingJobs.forEach(job => jobsGrid.appendChild(createJobCard(job)));
  }

  function clearFilters() {
    titleInput.value = '';
    expInput.value = '';
    if (window.location.search) {
      window.history.replaceState(null, '', 'jobs.html');
    }
    renderJobs();
  }

  searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    renderJobs();
  });

  clearBtn.addEventListener('click', clearFilters);
  emptyClearBtn.addEventListener('click', clearFilters);

  renderJobs();
});