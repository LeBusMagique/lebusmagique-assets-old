function getHomePageLink() {
    var h=$('header')[0];

    if(typeof(h) !== "undefined") {
      var i = document.createElement('IMG'),
          a = document.createElement('A'),
          height = h.offsetHeight;

      i.setAttribute('src', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=');
      i.setAttribute('style', 'height: ' + height + 'px; width: 100%');

      a.appendChild(i);
      a.setAttribute('href', '/');
      a.setAttribute('target', '_self');

      h.appendChild(a, h.childNodes[0]);
    }

}

setTimeout(getHomePageLink, 1000);