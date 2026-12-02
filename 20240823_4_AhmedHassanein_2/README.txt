================================================================================
IS231 - Web Technology | Phase 2 | Project 4: Job Search
Faculty of Computing & Artificial Intelligence - Cairo University
Group: 14 | Team Leader: Omar Walid Mohamed (20240823)
TA: Eng. Ahmed A. Hassanein
================================================================================

1. HOW TO RUN
-------------
Open the project folder using a local web server (e.g., VS Code Live Server on
http://localhost) so the Web Crypto API (crypto.subtle) works properly for
password hashing. A brand new site starts empty with no hard-coded accounts or
sample jobs; register a Company Administrator and a User via signup.html first.

2. STORAGE KEYS & RECORD FIELDS
-------------------------------
localStorage keys (prefixed with "jobSearch_"):
- jobSearch_users
  Fields: id (number), username (string), email (string), password (SHA-256 hex),
          role ("user" | "companyAdmin"), companyName (string, companyAdmin only)
- jobSearch_users_nextId
  Counter for auto-incrementing unique user IDs (never reused after deletion).

- jobSearch_jobs
  Fields: id (number), title (string), salary (number), companyName (string),
          status ("Open" | "Closed"), description (string),
          yearsOfExperience (number), createdBy (number, admin user id)
- jobSearch_jobs_nextId
  Counter for auto-incrementing unique job IDs.

- jobSearch_applications
  Fields: id (number), userId (number), jobId (number), applyDate (YYYY-MM-DD)
- jobSearch_applications_nextId
  Counter for auto-incrementing unique application IDs.

sessionStorage key:
- jobSearch_session
  Fields: id, username, role, companyName (password is never stored in session).

3. FORM VALIDATION RULES (TWO LAYERS)
-------------------------------------
A) Sign-Up Form (signup.html / js/signup.js)
   - HTML5:
     * Username: required, minlength="3", maxlength="20", pattern="[A-Za-z0-9_]+" with title.
     * Email: type="email", required.
     * Password: required, minlength="8", pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}" with title.
     * Confirm Password: type="password", required.
     * Account Type (Role): required radio group ("user" or "companyAdmin").
     * Company Name: minlength="2", maxlength="50" (required added dynamically for companyAdmin).
   - JavaScript:
     * Username and email must be unique (case-insensitive) among stored users.
     * Confirm Password must match Password (re-checked on both fields).
     * Company Name field is shown and marked required only when Company Administrator
       is selected; hidden and cleared otherwise. Whitespace-only input is rejected.

B) Login Form (login.html / js/login.js)
   - HTML5:
     * Username: required.
     * Password: required.
   - JavaScript:
     * Rejects whitespace-only username.
     * Verifies username and hashed password against stored users; displays one generic
       error ("Invalid username or password.") without revealing which field failed.

C) Add / Edit Job Form (job-form.html / js/job-form.js)
   - HTML5:
     * Job Title: required, minlength="3", maxlength="80".
     * Salary: type="number", required, min="0.01", step="0.01" (EGP per month).
     * Required Years of Experience: type="number", required, min="0", max="40", step="1".
     * Status: required select with "Open" and "Closed".
     * Description: textarea, required, minlength="20", maxlength="1000".
   - JavaScript:
     * Company field is auto-filled from the signed-in admin's account and read-only.
     * Rejects whitespace-only input in Job Title and Description.
     * In Edit mode (?id=), verifies the job exists and belongs to the admin's company.

D) Job Search Form (jobs.html / js/jobs.js)
   - HTML5:
     * Job Title: text input.
     * Max Years of Experience: type="number", min="0", max="40", step="1".
   - JavaScript:
     * Trims text, ignores case, matches partial title, and combines both filters.

4. ASSUMPTIONS
--------------
- Salary is specified in Egyptian Pounds per month (EGP/month).
- The years-of-experience search filter is a number and returns Open jobs that ask
  for that many years of experience or fewer (yearsOfExperience <= filter).
- Leaving search filters empty displays all Open jobs.
- "Jobs of the admin's company" matches companyName ignoring case and extra spaces,
  so multiple admins from the same company manage the same job list.
- Deleting a job also deletes all applications pointing to that jobId.
- A user can apply to each Open job only once; if an admin later closes a job,
  existing applications remain visible in My Applications with status "Closed".
- Logged-in users visiting login.html or signup.html are redirected to their home page.

5. PASSWORD SECURITY NOTE (SECTION 2.4)
---------------------------------------
Passwords in this prototype are hashed using the browser's built-in Web Crypto API
(crypto.subtle.digest('SHA-256', ...)) before being saved to localStorage, and
login compares the computed SHA-256 hashes rather than plain-text passwords.
However, localStorage is fundamentally unsafe for real user credentials because any
user or script with access to the browser can inspect and read all localStorage
entries directly in DevTools, and there is no server-side authentication or access
control. In Phase 3, password hashing (with proper salting) and session management
will be handled securely on the backend server.