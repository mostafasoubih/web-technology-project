const session = requireRole('companyAdmin');

document.addEventListener('DOMContentLoaded', function () {
  if (!session) return;

  const companyHeading = document.getElementById('company-heading');
  const alertBox = document.getElementById('dashboard-alert');
  const tableSection = document.getElementById('table-section');
  const emptySection = document.getElementById('empty-section');
  const tbody = document.getElementById('jobs-tbody');

  const deleteDialog = document.getElementById('delete-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogMessage = document.getElementById('dialog-message');
  const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
  const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

  let jobToDelete = null;

  companyHeading.textContent = session.companyName;

  const saved = new URLSearchParams(window.location.search).get('saved');
  if (saved === 'add') {
    showAlert('New job posting added successfully.');
  } else if (saved === 'edit') {
    showAlert('Job posting updated successfully.');
  }

  function showAlert(message) {
    alertBox.textContent = message;
    alertBox.hidden = false;
  }

  function openDeleteDialog(job) {
    jobToDelete = job;
    dialogTitle.textContent = 'Delete "' + job.title + '" (#' + job.id + ')?';
    dialogMessage.textContent =
      'Every application to this job will be deleted too. This data will be deleted permanently and cannot be undone.';
    deleteDialog.showModal();
  }

  function deleteJobAndApplications(job) {
    if (
      !job ||
      normalizeText(job.companyName) !== normalizeText(session.companyName)
    ) {
      return;
    }

    const relatedApps = find(
      TABLE.APPLICATIONS,
      app => Number(app.jobId) === Number(job.id)
    );
    relatedApps.forEach(app => remove(TABLE.APPLICATIONS, app.id));

    remove(TABLE.JOBS, job.id);
    renderDashboard();
    showAlert('Job "' + job.title + '" and its applications were deleted.');
  }

  function createJobRow(job) {
    const tr = document.createElement('tr');

    const idTd = document.createElement('td');
    const idStrong = document.createElement('strong');
    idStrong.textContent = '#' + job.id;
    idTd.appendChild(idStrong);

    const titleTd = document.createElement('td');
    titleTd.textContent = job.title;

    const companyTd = document.createElement('td');
    companyTd.textContent = job.companyName;

    const salaryTd = document.createElement('td');
    salaryTd.textContent = job.salary.toLocaleString() + ' EGP/month';

    const expTd = document.createElement('td');
    expTd.textContent = job.yearsOfExperience + ' years';

    const statusTd = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'badge ' + (job.status === 'Open' ? 'badge-open' : 'badge-closed');
    badge.textContent = job.status;
    statusTd.appendChild(badge);

    const actionsTd = document.createElement('td');
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    const editLink = document.createElement('a');
    editLink.href = 'job-form.html?id=' + job.id;
    editLink.className = 'btn btn-outline btn-sm';
    editLink.textContent = 'Edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => openDeleteDialog(job));

    actionsDiv.appendChild(editLink);
    actionsDiv.appendChild(deleteBtn);
    actionsTd.appendChild(actionsDiv);

    tr.append(idTd, titleTd, companyTd, salaryTd, expTd, statusTd, actionsTd);
    return tr;
  }

  function renderDashboard() {
    const companyJobs = find(
      TABLE.JOBS,
      job => normalizeText(job.companyName) === normalizeText(session.companyName)
    );

    tbody.replaceChildren();

    if (companyJobs.length === 0) {
      tableSection.hidden = true;
      emptySection.hidden = false;
      return;
    }

    tableSection.hidden = false;
    emptySection.hidden = true;
    companyJobs.forEach(job => tbody.appendChild(createJobRow(job)));
  }

  cancelDeleteBtn.addEventListener('click', function () {
    jobToDelete = null;
    deleteDialog.close();
  });

  confirmDeleteBtn.addEventListener('click', function () {
    if (jobToDelete) {
      deleteJobAndApplications(jobToDelete);
      jobToDelete = null;
    }
    deleteDialog.close();
  });

  renderDashboard();
});