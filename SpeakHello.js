(function (window) {
  var helloSpeaker = {}; // Создаем пространство имен
  var speakWord = "Hello";
  
  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  window.helloSpeaker = helloSpeaker; // Выставляем наружу
})(window);