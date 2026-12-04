$(function () {
  // Mobile navigation
  $('.menu-toggle').on('click', function () {
    $('.nav').toggleClass('open');
  });

  // Current year in the footer
  $('#year').text(new Date().getFullYear());

  // Contact form: validate and open the visitor's email application
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();
    const name = $('#visitorName').val().trim();
    const email = $('#visitorEmail').val().trim();
    const subject = $('#subject').val().trim();
    const message = $('#message').val().trim();

    if (!name || !email || !subject || !message) {
      $('#formStatus').text('Please complete all fields before sending.');
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:Surajshindogi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#formStatus').text('Opening your email application. Review the message and press Send there.');
    window.location.href = mailto;
  });
});
