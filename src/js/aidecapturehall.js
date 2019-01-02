$( document ).ready(function() {
  var hallBooking = window.location.href.indexOf('5a1579dfcec26d81329ea2c8');

  if(hallBooking > 0) {
    var $lblFirstname = $('label[for="firstname"]'),
        $iptFirstname = $('input#firstname'),
        $lblLastname = $('label[for="lastname"]'),
        $iptLastname = $('input#lastname');

    $lblFirstname.text('Nom de compte.1234');
    $iptFirstname.val('');
    $lblLastname.text('[TAG] de guilde');
    $iptLastname.val('');
  }

});