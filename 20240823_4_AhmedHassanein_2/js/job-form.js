const session = requireRole('companyAdmin');

document.addEventListener('DOMContentLoaded', function () {
  if (!session) return;

  const form = document.getElementById('job-form');
  const pageTitle = document.getElementById('page-title');
  const jobIdDisplay = document.getElementById('job-id-display');
  const companyInput = document.getElementById('job-company');
  const titleInput = document.getElementById('job-title');
  const salaryInput = document.getElementById('job-salary');
  const expInput = document.getElementById('job-exp');
  const statusSelect = document.getElementById('job-status');
  const descInput = document.getElementById('job-desc');
  const formError = document.getElementById('form-error');
  const saveBtn = document.getElementById('save-btn');

  companyInput.value = session.companyName;

  const params = new URLSearchParams(window.location.search);
  const editId = params.get('id');
  let editingJob = null;

  if (editId !== null) {
    editingJob = getById(TABLE.JOBS, editId);

    if (
      !editingJob ||
      normalizeText(editingJob.companyName) !== normalizeText(session.companyName)
    ) {
      formError.textContent = 'Job not found or you do not have permission to edit it.';
      formError.hidden = false;
      form.hidden = true;
      return;
    }

    pageTitle.textContent = 'Edit Job Posting';
    jobIdDisplay.textContent = '#' + editingJob.id;
    companyInput.value = editingJob.companyName;
    titleInput.value = editingJob.title;
    salaryInput.value = editingJob.salary;
    expInput.value = editingJob.yearsOfExperience;
    statusSelect.value = editingJob.status;
    descInput.value = editingJob.description;
    saveBtn.textContent = 'Update Job Posting';
  }

  attachLiveValidation(titleInput, () => validateNotBlank(titleInput, 'Job title'));
  attachLiveValidation(descInput, () => validateNotBlank(descInput, 'Description'));

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    validateNotBlank(titleInput, 'Job title');
    validateNotBlank(descInput, 'Description');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const jobFields = {
      title: titleInput.value.trim(),
      salary: Number(salaryInput.value),
      yearsOfExperience: Number(expInput.value),
      status: statusSelect.value,
      description: descInput.value.trim()
    };

    if (editingJob) {
      if (normalizeText(editingJob.companyName) !== normalizeText(session.companyName)) {
        return;
      }
      update(TABLE.JOBS, editingJob.id, jobFields);
      window.location.href = 'admin-dashboard.html?saved=edit';
    } else {
      insert(TABLE.JOBS, {
        ...jobFields,
        companyName: session.companyName,
        createdBy: session.id
      });
      window.location.href = 'admin-dashboard.html?saved=add';
    }
  });
});