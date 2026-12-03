function showModal(title, content) {
  ma.showModal({
    title,
    content,
    showCancel: false
  });
}

Page({
  data: {
    focus: false,
    inputValue: '',
    modelValue: '123'
  },
  bindinput: function () {
    return "替代输入框的内容"
  },
  bindKeyInput: function (e) {
    this.setData({
      inputValue: e.detail.value
    })
  },
  bindReplaceInput: function (e) {
    var value = e.detail.value
    var pos = e.detail.cursor
    var left
    if (pos !== -1) {
      // 光标在中间
      left = e.detail.value.slice(0, pos)
      // 计算光标的位置
      pos = left.replace(/11/g, '2').length
    }

    // 直接返回对象，可以对输入进行过滤处理，同时可以控制光标的位置
    return {
      value: value.replace(/11/g, '2'),
      cursor: pos
    }
    // 或者直接返回字符串,光标在最后边
    // return value.replace(/11/g,'2'),
  },
  bindfocus: function (e) {
    console.log("bindfocus:" + e.detail.value)
  },
  bindfocusauto: function (e) {
    showModal('bindfocusauto',e.detail.value);
  },
  bindconfirm: function (e) {
    console.log("bindconfirm:" + e.detail.value)
  },
  bindconfirmauto: function (e) {
    showModal('bindconfirmauto',e.detail.value);
  },
  bindblur: function (e) {
    console.log("bindblur:" + e.detail.value)
  },
  bindblurauto: function (e) {
    showModal('bindblurauto',e.detail.value);
  }
})
