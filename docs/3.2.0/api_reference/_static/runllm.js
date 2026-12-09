// This file used to load the docs' former chat widget. It now loads the shared Ask MLflow docs assistant hook,
// which does nothing until the assistant launches.
(function () {
  var script = document.createElement('script');
  script.src = 'https://mlflow.org/ask-mlflow.js';
  script.async = true;
  document.head.appendChild(script);
})();
