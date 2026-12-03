/**
 * 滑块计算位置
 */
var starLeft = 0;
var starTop = 0;
var starX = 0;
var starY = 0;
function liveTouchmove(event, ownerInstance) {
    //console.log(JSON.stringify(ownerInstance))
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
    var instance = ownerInstance.selectComponent('.liveMove'); // 返回组件的实例
    // instance.callMethod('callMe', { top: { top: { top: top, 'aa': '1' }, 'bb': '222' }, call: [1,2,3] })
    instance.setStyle({
        left: left,
        top: top +'px',
    });
}

/**
 * 点击直播入口
 * @param 
 */
function clickLive (event, ownerInstance) {
    ownerInstance.callMethod("bindEnter");
}
module.exports = {
  liveTouchmove: liveTouchmove,
  clickLive: clickLive,
};