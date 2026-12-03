Page({
  data: {
    show:false,
  },
  onClickShow(){
    this.setData({
      show: true
    })
  },
  onClickHide(){
    this.setData({
      show: false
    })
  },
  onLoad(options) {

  },
  onReady() {

  },
  onShow() {

  },
  onHide() {

  },
  onUnload() {

  },
  onShareAppMessage() {
    return {
      title: '',
    };
  },
});