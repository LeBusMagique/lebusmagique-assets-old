
function twb_highlight_row(idPreviousRow){
  var date = new Date();
  var h = date.getHours();
  var m = date.getMinutes();

  if (m<15) {
    m = "00";
  } else if (m<30) {
    m = "15";
  } else if (m<45) {
    m = "30";
  } else {
    m = "45"
  }

  // construct id of row to highlight
  var id = h + "" + m,
      $table = $('table#wbTable');

  if (idPreviousRow == null || idPreviousRow != id) {

    var $tr = $table.find('tr#'+id),
        rowIndex = $tr.index();

    $('table#wbTable tr').removeClass('current').removeClass('next');

    // $tr.css('background', 'rgba(210,30,30,0.9)');
    $tr.addClass('current');
    // $tr.next().css('background', 'rgba(240,170,30,0.9)');
    $tr.next().addClass('next');

    for (var i = 0; i<rowIndex; i++) {
      var nodeToShift = $table.find('tr').get(1);
      nodeToShift.remove();
      $table.append(nodeToShift);
    }
  }

  setTimeout('twb_highlight_row("'+id+'");','1000');
  return true;
}


function twb_init_checkbox(){

  // localStorage : https://developer.mozilla.org/fr/docs/Web/API/Storage/LocalStorage

  var key = 'LBM_WB_SAVED',
      now = new Date().toISOString().substr(0, 10),
      saved = localStorage.getItem(key);

  if(saved) {
    var choices = saved.split('|');

    if(choices.indexOf(now) < 0) {
      localStorage.removeItem(key);
    } else {
      var types = choices;
      types.splice(0, 1); // Retirer la date

      $.each(types, function(k, type) {
        // $('table#wbTable input[id^='+type+']').prop('checked', true).parents('tr').css('background', 'rgba(100, 150, 0, 0.9)');
        $('table#wbTable input[id^='+type+']').prop('checked', true).parents('tr').addClass('done');
      });
    }

  }

}


function twb_save_checkbox(id){

  var key = 'LBM_WB_SAVED',
      now = new Date().toISOString().substr(0, 10),
      saved = localStorage.getItem(key),
      checked = $('table#wbTable input#'+id).prop('checked'),
      type = id.substring(0, 8);

  $('table#wbTable input[id^='+type+']').prop('checked', checked).parents('tr').toggleClass('done');

  if(saved) {

    var choices = saved.split('|');

    if(checked) {
      choices.push(type);
    } else {
      var found = choices.indexOf(type);
      if(found >= 0) {
        choices.splice(found, 1);
      }
    }

  } else {

    var choices = new Array();
    choices.push(now);
    choices.push(type);

  }

  var saved_choices = choices.join('|');
  localStorage.setItem(key, saved_choices);

}

function twb_countdown(i) {

  var object = $('table#wbTable tr td#cd' + i);
	var innerHTML = object.html().split(' ');

	if (object.parents('tr').index() !== 0){
		var currentDate = new Date();
		var hours = innerHTML[0].split(':');
		var eventDate = new Date();

    eventDate.setHours(hours[0], hours[1], 0);

    if (eventDate < currentDate) {
			eventDate.setTime(eventDate.getTime() + (24*60*60*1000));
		}

    var hoursCD, minutesCD, secondsCD;
		var secondsToEvent = (eventDate.getTime() - currentDate.getTime()) / 1000;

    hoursCD = parseInt(secondsToEvent / 3600);
		secondsToEvent = secondsToEvent % 3600;
		minutesCD = parseInt(secondsToEvent / 60);
		secondsCD = parseInt(secondsToEvent % 60);

    object.html( innerHTML[0] + ' (dans ' + (hoursCD > 0 ? hoursCD + 'h ' : '') + (minutesCD > 0 ? minutesCD + 'min ' : '') + secondsCD + 's)' );

	} else {
    object.html( innerHTML[0] + ' (en cours)' );
	}

	setTimeout(twb_countdown, 1000, i);
}

function _init_timersworldboss() {

  var exists = $(document).find('table#wbTable');

  if(exists.length > 0) {
    twb_highlight_row();
    twb_init_checkbox();

    $(document).on('click', 'table#wbTable input[type="checkbox"]', function(e) {
      var id = $(this).attr('id');
      twb_save_checkbox(id);
    });

    for (var i=1; i<=114; i++){
      twb_countdown(i);
    }
  }

}


$(document).ready(function() {
  _init_timersworldboss();
});