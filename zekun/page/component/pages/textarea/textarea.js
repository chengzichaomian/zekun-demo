Page({
  data: {
    focus: false
  },
  bindblur: function(e) {
    console.log('blur:')
    console.log(e.detail)
  },
  bindfocus: function(e) {
    console.log('focus:')
    console.log(e.detail)
  },
  bindlinechange: function(e) {
    console.log('linechange')
    console.log(e.detail)
  },
  bindinput: function(e) {
    console.log('input:')
    console.log(e.detail)
  },
  bindconfirm: function(e) {
    console.log('confirm')
    console.log(e.detail)
  }
})
