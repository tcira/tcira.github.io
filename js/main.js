document.addEventListener('DOMContentLoaded', function () {
  // Initialize Mobile Sidenav
  var sidenavElems = document.querySelectorAll('.sidenav');
  M.Sidenav.init(sidenavElems);

  // Initialize ScrollSpy
  var scrollspyElems = document.querySelectorAll('.scrollspy');
  M.ScrollSpy.init(scrollspyElems, {
    scrollOffset: 70
  });
});
