/* Microsoft Clarity (y5d4l2rwmo)
 * Owner opt-out, this browser only:
 *   https://www.rowanlin1229.com/?clarity=off   stop sending, remembered
 *   https://www.rowanlin1229.com/?clarity=on    start sending again
 * localhost / file:// never send unless ?clarity=on on that visit.
 */
(function () {
  var PROJECT_ID = "y5d4l2rwmo";
  var KEY = "clarity-exclude";
  var params;
  try {
    params = new URLSearchParams(location.search);
  } catch (e) {
    params = { get: function () { return null; } };
  }

  var forceOn = params.get("clarity") === "on";
  var forceOff = params.get("clarity") === "off";

  try {
    if (forceOff) localStorage.setItem(KEY, "1");
    if (forceOn) localStorage.removeItem(KEY);
  } catch (e) {}

  if (forceOff) {
    console.info("[clarity] owner opt-out saved. Use ?clarity=on to reverse.");
    return;
  }

  if (!forceOn) {
    try {
      if (localStorage.getItem(KEY) === "1") return;
    } catch (e) {}
    var host = location.hostname;
    if (
      location.protocol === "file:" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "[::1]"
    ) {
      return;
    }
  }

  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", PROJECT_ID);
})();
