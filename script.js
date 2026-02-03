fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    let totalScore = 0;
    data.forEach((item, index) => {
      totalScore += item.score;
      const category = item.category.toLowerCase();
      const div = document.querySelector(`.${category}`);
      if (div) {
        div.querySelector("img").src = item.icon;
        div.querySelector(`#h${index + 1}`).textContent = item.category;
        div.querySelector("#num").innerHTML = `<b>${item.score}</b> / 100`;
      }
    });
    const averageScore = Math.round(totalScore / data.length);
    document.querySelector(".score span").textContent = averageScore;
  });
