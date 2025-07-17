function get_mounts() {
  var $mounts_api_key = $("[data-mounts] input#mounts_api_key");
  if ($mounts_api_key.val().length > 0) {
    $.getJSON(
      "https://api.guildwars2.com/v2/account/mounts/skins?access_token=" +
        $mounts_api_key.val(),
      function (data) {
        $("[data-mounts] span#mounts_i_have").text(data.length);

        $.each(data, function (i, mount) {
          $('[data-mounts] tr[data-mount="' + mount + '"]').hide();

          if (
            localStorage.getItem("mounts_api_key") !== $mounts_api_key.val()
          ) {
            localStorage.setItem("mounts_api_key", $mounts_api_key.val());
          }
        });
      }
    ).fail(function (e) {
      var mounts_error_msg = e.responseJSON.text;
      switch (mounts_error_msg) {
        case "Invalid access token":
          alert("Clé API invalide");
          $mounts_api_key.val("").focus();
          break;

        case "requires scope progression":
          alert('Vous devez utiliser une clé avec un accès à "progression".');
          $mounts_api_key.val("").focus();
          break;
      }
    });
  } else {
    alert("Merci de renseigner une clé API.");
    $mounts_api_key.focus();
  }
}

function _init_mounts() {
  var $mounts = $("#main").find("div[data-mounts]");

  if ($mounts.length > 0) {
    $("#main [data-mounts]").each(function () {
      $target = $(this);
      $target.html("<p>Chargement en cours...</p>");

      $.get("https://outils.lebusmagique.fr/api/mounts.php", function (data) {
        $target.html(data);

        var mounts_api_key = localStorage.getItem("mounts_api_key");

        if (mounts_api_key) {
          $target.find("input#mounts_api_key").val(mounts_api_key);
          get_mounts();
        }
      });
    });

    $target.find("table").tablesorter({
      headers: {
        1: { sorter: false },
        2: { sorter: false },
        3: { sorter: false },
        6: { sorter: false },
        7: { sorter: false },
        8: { sorter: false },
      },
      widgets: ["staticRow", "zebra"],
      widgetOptions: {
        zebra: ["", ""],
      },
      textExtraction: {
        ".type_numeric": function (node) {
          return $(node).find("span").attr("data-value");
        },
        ".type_date": function (node) {
          return $(node).find("span").attr("data-value");
        },
        ".type_time": function (node) {
          return $(node).find("span").attr("data-value");
        },
      },
    });
  }

  $(document).on("click", "[data-mounts] button#mounts_send", function () {
    get_mounts();
  });

  $(document).on("click", "[data-mounts] button#mounts_reset", function () {
    localStorage.removeItem("mounts_api_key");
    $("[data-mounts] tr[data-mount]").show();
    $("#mounts_api_key").val("").focus();
    $("#mounts_i_have").text(0);
  });
}

$(document).ready(function () {
  _init_mounts();
});
