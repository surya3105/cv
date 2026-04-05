const bookingTypeInputs = document.querySelectorAll('input[name="bookingType"]');
const summary = document.getElementById('summary');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

function renderBookingSummary() {
  const selected = document.querySelector('input[name="bookingType"]:checked')?.value;

  if (selected === 'token') {
    summary.innerHTML = 'Booking summary: <strong>₹100 token advance selected.</strong>';
    return;
  }

  summary.innerHTML = 'Booking summary: <strong>Normal booking selected. Pay at appointment.</strong>';
}

bookingTypeInputs.forEach((input) => {
  input.addEventListener('change', renderBookingSummary);
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    formMessage.textContent = 'Please fill all required fields before submitting.';
    formMessage.style.color = '#8b1f1f';
    bookingForm.reportValidity();
    return;
  }

  const selectedServices = [
    ...bookingForm.querySelectorAll('input[name="service"]:checked'),
  ].map((node) => node.value);

  const bookingType = bookingForm.querySelector('input[name="bookingType"]:checked')?.value;
  const bookingLabel = bookingType === 'token' ? '₹100 token advance' : 'normal booking';

  formMessage.style.color = '#256336';
  formMessage.textContent =
    'Thank you! Your request has been captured for ' +
    bookingLabel +
    (selectedServices.length ? ` with ${selectedServices.length} selected service(s).` : '.');

  bookingForm.reset();
  bookingForm.querySelector('input[name="bookingType"][value="token"]').checked = true;
  renderBookingSummary();
});

renderBookingSummary();
