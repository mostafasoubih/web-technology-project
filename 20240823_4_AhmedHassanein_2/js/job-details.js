const session = requireRole('user');

document.addEventListener('DOMContentLoaded', function () {
  if (!session) return;

  const detailsError = document.getElementById('details-error');
  const applySuccess = document.getElementById('apply-success');
  const detailsSection = document.getElementById('details-section');
  const applyBtn = document.getElementById('apply-btn');

  const jobId = new URLSearchParams(window.location.search).get('id');
  const job = jobId ? getById(TABLE.JOBS, jobId) : null;

  if (!job) {
    detailsError.textContent = 'Job not found.';
    detailsError.hidden = false;
    return;
  }

  document.getElementById('job-id-header').textContent = 'Job #' + job.id;
  document.getElementById('job-title').textContent = job.title;
  document.getElementById('job-company-header').textContent = job.companyName;

  const badge = document.getElementById('job-status-badge');
  badge.textContent = job.status;
  badge.className = 'badge ' + (job.status === 'Open' ? 'badge-open' : 'badge-closed');

  document.getElementById('job-id-box').textContent = '#' + job.id;
  document.getElementById('job-company-box').textContent = job.companyName;
  document.getElementById('job-salary').textContent = job.salary.toLocaleString() + ' EGP/month';
  document.getElementById('job-exp').textContent =
    job.yearsOfExperience + (job.yearsOfExperience === 1 ? ' year' : ' years');
  document.getElementById('job-status-text').textContent = job.status;
  document.getElementById('job-desc').textContent = job.description;

  detailsSection.hidden = false;

  function hasUserApplied(targetJobId) {
    return (
      find(
        TABLE.APPLICATIONS,
        app => Number(app.userId) === Number(session.id) && Number(app.jobId) === Number(targetJobId)
      ).length > 0
    );
  }

  function updateApplyButton(currentJob) {
    if (hasUserApplied(currentJob.id)) {
      applyBtn.textContent = 'Applied';
      applyBtn.disabled = true;
    } else if (currentJob.status !== 'Open') {
      applyBtn.textContent = 'Apply (Closed)';
      applyBtn.disabled = true;
    } else {
      applyBtn.textContent = 'Apply for this Job';
      applyBtn.disabled = false;
    }
  }

  applyBtn.addEventListener('click', function () {
    const freshJob = getById(TABLE.JOBS, job.id);
    if (!freshJob) {
      detailsError.textContent = 'This job is no longer available.';
      detailsError.hidden = false;
      detailsSection.hidden = true;
      return;
    }

    if (freshJob.status !== 'Open' || hasUserApplied(freshJob.id)) {
      updateApplyButton(freshJob);
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    insert(TABLE.APPLICATIONS, {
      userId: session.id,
      jobId: freshJob.id,
      applyDate: today
    });

    updateApplyButton(freshJob);
    applySuccess.textContent =
      'Your application for ' + freshJob.title + ' (#' + freshJob.id + ') was submitted.';
    applySuccess.hidden = false;
  });

  updateApplyButton(job);
});