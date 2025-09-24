
// Dark icon animation embedded directly for Framer/GitHub Pages
var animationData = {
  "v": "5.7.4",
  "fr": 30,
  "ip": 0,
  "op": 60,
  "w": 200,
  "h": 200,
  "nm": "Dark Icon",
  "ddd": 0,
  "assets": [],
  "layers": [
    {
      "ddd": 0,
      "ind": 1,
      "ty": 4,
      "nm": "Dark Shape",
      "sr": 1,
      "ks": {
        "o": {"a": 0, "k": 100},
        "r": {"a": 0, "k": 0},
        "p": {"a": 0, "k": [100, 100, 0]},
        "a": {"a": 0, "k": [0, 0, 0]},
        "s": {"a": 0, "k": [100, 100, 100]}
      },
      "shapes": [
        {
          "ty": "rc",
          "d": 1,
          "s": {"a": 0, "k": [60, 60]},
          "p": {"a": 0, "k": [0, 0]},
          "r": {"a": 0, "k": 10},
          "nm": "Rectangle Path 1"
        },
        {
          "ty": "fl",
          "c": {"a": 0, "k": [1, 1, 1, 1]},
          "o": {"a": 0, "k": 100},
          "r": 1,
          "nm": "Fill 1"
        }
      ],
      "ip": 0,
      "op": 60,
      "st": 0,
      "bm": 0
    }
  ]
};

// Initialize the Lottie animation
lottie.loadAnimation({
  container: document.getElementById("dark-icon"),
  renderer: "svg",
  loop: false,
  autoplay: true,
  animationData: animationData,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid meet",
    clearCanvas: false
  }
});
