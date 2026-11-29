// Applies the saved theme before first paint (no light/dark flash). Dark is the default.
;(function () {
  var dark = true
  try {
    var t = localStorage.getItem('pcm-theme')
    if (t === 'light') dark = false
  } catch (e) {}
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
})()
