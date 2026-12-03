Page({
  data: {
    currentValue: "default"
  },
  chooseValue (e) {
    this.setData({
      currentValue: e.currentTarget.dataset.value
    })
  },
  onLoad (options) {

  },
  onReady () {

  },
  onShow () {

  },
  onHide () {

  },
  onUnload () {

  },
  onShareAppMessage () {
    return {
      title: '',
    };
  },
});