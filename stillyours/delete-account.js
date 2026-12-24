(function () {
  var emailEl = document.getElementById('email');
  var otpEl = document.getElementById('otp');
  var confirmEl = document.getElementById('confirm');
  var statusEl = document.getElementById('status');
  var stepEmail = document.getElementById('step-email');
  var stepVerify = document.getElementById('step-verify');
  var btnOtp = document.getElementById('btn-otp');
  var btnDelete = document.getElementById('btn-delete');
  var btnRestart = document.getElementById('btn-restart');
  var endpoint = 'https://zsqymapyvbixurbrzjvq.supabase.co/functions/v1/delete-account';

  function setStatus(text, kind) {
    statusEl.textContent = text || '';
    statusEl.className = 'msg' + (kind ? ' ' + kind : '');
  }

  function post(body) {
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().then(function (data) {
        return { okHttp: res.ok, status: res.status, data: data || {} };
      }).catch(function () {
        return { okHttp: res.ok, status: res.status, data: { error: 'bad_response' } };
      });
    });
  }

  btnOtp.addEventListener('click', function () {
    var email = (emailEl.value || '').trim();
    if (!email || email.indexOf('@') < 0) {
      setStatus('Enter a valid email address.', 'err');
      return;
    }
    btnOtp.disabled = true;
    setStatus('Sending verification code…');
    post({ action: 'request_otp', email: email }).then(function (result) {
      btnOtp.disabled = false;
      if (result.data && result.data.ok) {
        stepEmail.classList.add('hidden');
        stepVerify.classList.remove('hidden');
        setStatus(result.data.message || 'Check your email for a code.', 'ok');
      } else {
        setStatus((result.data && result.data.message) || 'Could not start deletion. Try again later.', 'err');
      }
    }).catch(function () {
      btnOtp.disabled = false;
      setStatus('Network error. Try again.', 'err');
    });
  });

  btnDelete.addEventListener('click', function () {
    var email = (emailEl.value || '').trim();
    var token = (otpEl.value || '').trim();
    var confirmation = (confirmEl.value || '').trim();
    if (!token) {
      setStatus('Enter the verification code from your email.', 'err');
      return;
    }
    btnDelete.disabled = true;
    setStatus('Verifying and deleting…');
    post({
      action: 'verify_and_delete',
      email: email,
      token: token,
      confirmation: confirmation
    }).then(function (result) {
      btnDelete.disabled = false;
      if (result.data && result.data.ok) {
        stepVerify.classList.add('hidden');
        setStatus(result.data.message || 'Your account is closed.', 'ok');
      } else {
        setStatus((result.data && result.data.message) || 'Deletion failed. Check the code and try again.', 'err');
      }
    }).catch(function () {
      btnDelete.disabled = false;
      setStatus('Network error. Try again.', 'err');
    });
  });

  btnRestart.addEventListener('click', function () {
    stepVerify.classList.add('hidden');
    stepEmail.classList.remove('hidden');
    otpEl.value = '';
    confirmEl.value = '';
    setStatus('');
  });
})();
