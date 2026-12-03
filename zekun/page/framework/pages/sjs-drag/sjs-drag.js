var starLeft = 0;
var starTop = 0;
var starX = 0;
var starY = 0;

var pageObject = {
  data: {
    style: 'top:352px;left:100px'
  },
  liveTouchmove(event) {
    var left = 0, top = 0;
    var diffX = 0, diffY = 0;
    if(event.type === 'touchstart') {
        starLeft = event.currentTarget.offsetLeft;
        starTop = event.currentTarget.offsetTop;
        starX = event.changedTouches[0].clientX;
        starY = event.changedTouches[0].clientY;
        left = starLeft; top = starTop;
    } else {
        diffX = event.changedTouches[0].clientX - starX;
        diffY = event.changedTouches[0].clientY - starY;
        left = starLeft + diffX;
        top = starTop + diffY;
    }
    left = left + 'px';
    this.setData({
      style: `top:${top}px; left:${left}`
    })
  },
  callMe(args) {
    console.log(args.top)
  }
}

Page(pageObject)
