@import "../../node_modules/clipboard/dist/clipboard.js";

$('document').ready(function(){
  var clipboard = new ClipboardJS('#copy-button', {
    text: function(trigger) {

      var text = trigger.getAttribute('target-text');

      if(typeof(text) == 'string') {
        return text;
      }

    }
  });

});