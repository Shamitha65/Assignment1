// jQuery runs this code after the page has fully loaded
$(document).ready(function () {

  // 1. Phone menu: clicking the button shows/hides the menu
  $('#menu-btn').click(function () {
    $('.menu').toggleClass('open');
  });

  // 2. Cards fade in softly when the page opens
  $('.card').hide().fadeIn(700);

  // 3. Typing effect for the role line on the home page
  var roles = ['B.E. Computer Science Student', 'Web Developer', 'Software Developer in the making'];
  var r = 0, c = 0;
  function type() {
    if ($('#role').length === 0) return;      // do nothing on other pages
    var word = roles[r];
    $('#role').text(word.substring(0, c));
    c++;
    if (c > word.length) { r = (r + 1) % roles.length; c = 0; setTimeout(type, 1200); }
    else { setTimeout(type, 90); }
  }
  type();

  // 4. Show today's year in the footer
  $('#year').text(new Date().getFullYear());
});
