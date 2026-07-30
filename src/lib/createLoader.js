// Fake progressive loader. Ticks the percentage up randomly to ~91%, then the
// `loaded()` promise (called once the 3D scene is actually ready) races it to 100%.
// Recovered from the original bundle.

export default function createLoader(setPercent) {
  let percent = 0;

  let timer = setInterval(() => {
    if (percent <= 50) {
      percent += Math.round(5 * Math.random());
      setPercent(percent);
    } else {
      clearInterval(timer);
      timer = setInterval(() => {
        percent += Math.round(Math.random());
        setPercent(percent);
        if (percent > 91) clearInterval(timer);
      }, 2000);
    }
  }, 100);

  return {
    loaded() {
      return new Promise((resolve) => {
        clearInterval(timer);
        timer = setInterval(() => {
          if (percent < 100) {
            percent++;
            setPercent(percent);
          } else {
            resolve(percent);
            clearInterval(timer);
          }
        }, 2);
      });
    },
    percent,
    clear() {
      clearInterval(timer);
      setPercent(100);
    },
  };
}
